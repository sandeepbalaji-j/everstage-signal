import { useState } from "react";
import { useApp } from "../state/AppState";
import { Button, Field, SignalCard } from "../components/primitives";
import {
  DISMISSAL_REASONS,
  HALBERD_DISMISSAL_NOTE,
  getAccountForDeal,
  getContactsForDeal,
  getDealById,
  getPipelineForRep,
  getSignalById,
} from "../data";
import type { DismissalReason } from "../data";

/**
 * Signal correction — desktop, 1440.
 *
 * This screen exists because every other candidate will only show the product
 * being right.
 *
 * A false positive is the failure mode that actually kills products in this
 * category. Three wrong flags and the rep stops reading, and once she has
 * stopped reading, the one that mattered goes past her too. So the interesting
 * question is not "is the detection good" — it is "what happens the fourth
 * time it is wrong, and can she do anything about it."
 *
 * The signal here renders in exactly the same component at exactly the same
 * weight as the Sundaram one. The product does not know it is wrong. That is
 * the point, and dressing a medium-confidence signal differently would be the
 * product pretending it has a certainty it does not have.
 *
 * Deliberately absent: thumbs up and down, star ratings, "Was this helpful?",
 * and any apologetic microcopy. None of those tell the rep where her correction
 * went, which is the only thing that would make her bother a second time.
 */

export default function SignalCorrection({
  signalId,
  onNext,
}: {
  signalId: string;
  onNext?: () => void;
}) {
  const { dispatch, state, ledger } = useApp();
  const signal = getSignalById(signalId);
  const deal = signal ? getDealById(signal.dealId) : undefined;
  const account = signal ? getAccountForDeal(signal.dealId) : undefined;
  const contacts = deal ? getContactsForDeal(deal.id) : [];
  /* Whoever was quoted, and whoever actually decides — both derived. */
  const ortiz = contacts.find((c) => c.name === signal?.evidence.speaker);
  const dunne = contacts.find((c) => c.role === "economic_buyer");

  const [reason, setReason] = useState<DismissalReason>("misread_context");
  const [note, setNote] = useState(HALBERD_DISMISSAL_NOTE);

  if (!signal || !account || !ortiz || !dunne) return null;

  const alreadyDismissed = Boolean(state.dismissed[signal.id]);
  const otherDeals = deal ? getPipelineForRep(deal.ownerId).length - 1 : 0;

  return (
    <main className="correction">
      <header className="band">
        <div className="band__inner">
          <h1 className="t-display">{account.name}</h1>
          <p className="band__sub">
            One signal, and your read of it. The product has no way of knowing
            this one is wrong until you say so.
          </p>
        </div>
      </header>

      {/*
        Two columns, and the division is the argument: what you tell it on the
        left, what it does about that on the right, both on screen at once.
        Stacked in one column the consequence sat below the fold, which is
        exactly the arrangement that teaches people corrections go nowhere.
      */}
      <div className="correction__columns">
      <div className="correction__left">

      {/* ------------------------------------------------- the signal itself */}
      <section className="correction__section">
        <h2 className="correction__section-title">What we surfaced</h2>
        <p className="correction__note">
          
        </p>
        <div className="correction__signal">
          <SignalCard signal={signal} />
        </div>
      </section>

      {/* ----------------------------------------------- the reason capture */}
      <section className="correction__section">
        <h2 className="correction__section-title">Why it isn't one</h2>
        <p className="correction__note">
          Pick the closest reason, then tell us what we missed.
        </p>

        <div className="reasons">
          {DISMISSAL_REASONS.map((preset) => (
            <label key={preset.value} className="reason">
              <input
                type="radio"
                name="correction-reason"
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
          />
        </div>

      </section>
      </div>

      <aside className="correction__right">

      {/* --------------------------------------------- where the correction goes */}
      <section className="correction__section">
        <h2 className="correction__section-title">What changes because of that</h2>
        <p className="correction__note">
          This is what your correction changes, before you confirm it.
        </p>

        <div className="rule__field">
          <div className="rule">
            <span className="rule__label">The rule that changes</span>
            <p className="rule__body">
              On {account.name}, a competitor named by a technical evaluator no
              longer surfaces on its own.
              <span className="rule__scope">
                Scoped to this account only. Named by {dunne.name} —{" "}
                {dunne.title}, and the person who signs — it still will, at the
                same confidence as before.
              </span>
            </p>
          </div>

          <div className="rule">
            <span className="rule__label">The threshold that moves</span>
            <p className="rule__body">
              Competitor mentions on {account.name} now have to clear a higher
              bar before you see them.
            </p>
            <div className="rule__field">
              <Field
                label="Display floor, competitor mentions on this account"
                value="High confidence"
                previousValue="Medium confidence"
              />
            </div>
          </div>

          <div className="rule">
            <span className="rule__label">What happens below that bar</span>
            <p className="silence-rule">
              Below this confidence, we say nothing rather than guess.
            </p>
            <span className="rule__scope">
              
            </span>
          </div>

          {/*
            The honest counterpart. A reviewer's next question is always "so does
            dismissing things teach it to shut up" — answering it before it is
            asked is the difference between a correction path and a mute button.
          */}
          <div className="rule">
            <span className="rule__label">What does not change</span>
            <p className="rule__body">
              Nothing on your other {otherDeals} deals. This is a rule about{" "}
              {ortiz.name} on {account.name} — not a rule about engineers, and
              not a rule about your book.
            </p>
          </div>
        </div>

        <div className="disclose__confirm">
          {alreadyDismissed ? (
            <p className="disclose__confirm-note">
              Dismissed. It is off your list, the rule above is live on{" "}
              {account.name}, and the ledger on the left has moved.
            </p>
          ) : (
            <>
              <Button
                variant="primary"
                onClick={() =>
                  dispatch({
                    type: "dismiss",
                    signalId: signal.id,
                    reason,
                    note,
                  })
                }
              >
                Dismiss this signal
              </Button>
              <p className="disclose__confirm-note">
                You can reopen it from the deal at any point.
              </p>
            </>
          )}
        </div>
      </section>

      {/* ------------------------------------------------------- the ledger */}
      <section className="correction__section">
        <h2 className="correction__section-title">Since you started using this</h2>
        <p className="correction__note">
          Your numbers, not ours. 
        </p>

        <div className="ledger">
          <div className="ledger__row">
            <span>Signals shown</span>
            <span className="ledger__count">{ledger.shown}</span>
          </div>
          <div className="ledger__row">
            <span>Confirmed useful by you</span>
            <span className="ledger__count">{ledger.confirmedUseful}</span>
          </div>
          <div className="ledger__row ledger__row--total">
            <span>Dismissed, including this one</span>
            <span className="ledger__count">{ledger.dismissed}</span>
          </div>
        </div>
      </section>
      </aside>
      </div>

      <div className="payback__next">
        <Button variant="secondary" onClick={onNext}>
          See the same nine weeks, twice
        </Button>
      </div>
    </main>
  );
}
