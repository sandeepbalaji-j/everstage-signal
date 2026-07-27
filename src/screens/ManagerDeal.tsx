import { Button, CrmRecord, Receipt, Timeline } from "../components/primitives";
import { useApp } from "../state/AppState";
import {
  NOW,
  DANIEL,
  getAccountForDeal,
  getCallsForDeal,
  getDealById,
  getManagerQueue,
  getRepById,
  getSignalsForDeal,
} from "../data";
import type { TimelineEntry } from "../components/primitives/Timeline";
import {
  formatDay,
  formatDuration,
  formatMoney,
  formatRemaining,
} from "../lib/format";

/**
 * The manager's view of a deal.
 *
 * WHY THIS SCREEN EXISTS
 *
 * Clicking a deal from Rohit's team view used to land him on the rep's private
 * screen. It opened with "Three things done while you were on other calls",
 * showed Priya's drafted email as though it were his, and offered Edit and Keep
 * controls on her CRM writes. He was reading copy written in the second person
 * to somebody else, and he had lost his manager context entirely.
 *
 * Same deal, different job. What is deliberately NOT here:
 *
 *   - The drafted follow-up. It is not his email.
 *   - Any Edit or Keep control. They are not his fields.
 *   - "Before your next call". That is her prep, not his.
 *   - Any sentence written in the second person to the rep. Every string on
 *     this screen was audited for that.
 *
 * It also fills a real gap: Rohit could not look at a deal that had NOT fired
 * a signal, and any manager will want to. When nothing has fired, the screen
 * says so plainly rather than manufacturing a reason for concern — the
 * product's credibility rests on being willing to say nothing is wrong.
 */

export default function ManagerDeal({ dealId }: { dealId: string }) {
  const { resolveSignal } = useApp();
  const deal = getDealById(dealId);
  const account = getAccountForDeal(dealId);
  if (!deal || !account) return null;

  const rep = getRepById(deal.ownerId);
  const repFirst = rep?.name.split(" ")[0] ?? "the rep";
  const seeded = getSignalsForDeal(dealId, NOW)[0];
  const signal = seeded ? resolveSignal(seeded) : undefined;
  const item = getManagerQueue(DANIEL.id).find((q) => q.dealId === dealId);
  const calls = getCallsForDeal(dealId).filter((c) => c.startedAt <= NOW);
  /* Same shape as the rep's timeline, built from the same sources — the deal
     history is not a different fact depending on who is reading it. */
  const entries: TimelineEntry[] = [
    ...calls.map((call) => ({
      at: call.startedAt,
      entry: {
        id: call.id,
        date: formatDay(call.startedAt),
        title: call.title,
        meta: formatDuration(call.durationMinutes),
        kind: "event" as const,
      },
    })),
    ...getSignalsForDeal(dealId, NOW).map((s) => ({
      at: s.detectedAt,
      entry: {
        id: s.id,
        date: formatDay(s.detectedAt),
        title: s.whyItMatters,
        meta: "",
        kind: "signal" as const,
      },
    })),
  ]
    .sort((a, b) => a.at.localeCompare(b.at))
    .map((d) => d.entry);

  return (
    <main className="payback">
      <header className="band">
        <div className="band__inner band__inner--split">
          <div>
            <h1 className="t-display">{account.name}</h1>
            <p className="band__sub">
              {rep?.name} · {deal.stage.replace("_", " ")} ·{" "}
              {deal.forecastCategory.replace("_", " ")} · closes{" "}
              {formatDay(deal.closeDate)}
            </p>
          </div>
          <span className="band__figure">{formatMoney(deal.amount)}</span>
        </div>
      </header>

      <div className="payback__columns">
        <div>
          {/* ------------------------------------------------- the signal */}
          <section className="payback__section">
            <div className="payback__section-head">
              <h2 className="payback__section-title">
                {signal ? "What fired" : "Nothing has fired"}
              </h2>
            </div>

            {signal ? (
              <>
                <p className="facts__summary">{signal.whyItMatters}</p>

                <div className="queue__receipt">
                  <Receipt evidence={signal.evidence} />
                </div>

                <p className="queue__seen">
                  {repFirst} will see that you opened this.
                </p>

                {signal.disclosure ? (
                  <p className="queue__disclosure">
                    {signal.disclosure.choice === "dismissed"
                      ? `${repFirst} dismissed this on ${formatDay(signal.disclosure.chosenAt)}.`
                      : signal.disclosure.choice === "escalated"
                        ? `${repFirst} asked you in on ${formatDay(signal.disclosure.chosenAt)}.`
                        : `${repFirst} is working this.`}
                    {signal.disclosure.escalatesOn ? (
                      <>
                        {" "}
                        <span className="queue__countdown">
                          {formatRemaining(NOW, signal.disclosure.escalatesOn)}
                        </span>
                        , then it moves to the top of your queue.
                      </>
                    ) : null}
                  </p>
                ) : null}
              </>
            ) : (
              /* No manufactured concern. This is the honest state and it is
                 the one a manager will hit most often. */
              <p className="queue__happened">
                Nothing has fired on this deal. Last touched{" "}
                {formatDay(deal.lastActivityAt)}, next meeting{" "}
                {deal.nextMeetingAt
                  ? formatDay(deal.nextMeetingAt)
                  : "not booked"}
                .
              </p>
            )}
          </section>

          {/* -------------------------------------------- worth doing */}
          {item ? (
            <section className="payback__section">
              <div className="payback__section-head">
                <h2 className="payback__section-title">Worth doing</h2>
              </div>
              <p className="queue__intervention">
                {item.recommendedIntervention}
              </p>
              <div className="queue__actions">
                {item.actions.map((action, i) => (
                  <Button
                    key={action}
                    variant={
                      i === item.actions.length - 1
                        ? "ghost"
                        : i === 0
                          ? "primary"
                          : "secondary"
                    }
                  >
                    {action}
                  </Button>
                ))}
              </div>
            </section>
          ) : null}

          {/* ------------------------------------------------ the record */}
          <section className="payback__section">
            <div className="payback__section-head">
              <h2 className="payback__section-title">The record</h2>
              <p className="payback__section-note">
                Read only.
                <br />
                These are not your fields.
              </p>
            </div>
            <CrmRecord dealId={dealId} readOnly />
          </section>
        </div>

        {/* ------------------------------------------------------- right */}
        <aside className="payback__right">
          <section className="payback__section">
            <div className="payback__section-head">
              <h2 className="payback__section-title">The deal so far</h2>
            </div>
            <Timeline entries={entries} />
          </section>

          <section className="payback__section">
            <div className="payback__section-head">
              <h2 className="payback__section-title">
                What {repFirst} has done
              </h2>
              <p className="payback__section-note">Recent activity. No score.</p>
            </div>

            <div className="did">
              {calls.slice(0, 5).map((call) => (
                <div key={call.id} className="did__row">
                  <span className="did__when">{formatDay(call.startedAt)}</span>
                  <span className="did__what">
                    {call.title} · {formatDuration(call.durationMinutes)}
                    {call.loggedNote ? (
                      <span className="did__own"> · own notes added</span>
                    ) : null}
                  </span>
                </div>
              ))}
              {calls.length === 0 ? (
                <p className="queue__withheld-note">
                  No calls recorded on this deal.
                </p>
              ) : null}
            </div>
          </section>
        </aside>
      </div>
    </main>
  );
}
