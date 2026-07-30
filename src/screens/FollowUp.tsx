import {
  MERIDIAN_DRAFT_RESTRAINT,
  getAccountForDeal,
  getCallById,
  getDraftForCall,
  getDraftSources,
} from "../data";
import { Button, EmptyState, Receipt } from "../components/primitives";
import { useApp } from "../state/AppState";
import { formatDay, formatDuration, formatTime } from "../lib/format";

/**
 * THE DRAFTED FOLLOW-UP — #/rep/followup/:callId
 *
 * The brief's loudest rep pain is writing follow-ups. The build asserted "17
 * follow-ups drafted" on the week screen and showed one of them folded into a
 * column on the deal view, which is the wrong weight for the thing a rep
 * actually spends her evening on. It gets its own screen.
 *
 * THE RECEIPT COLUMN IS THE SCREEN. Anyone can render a generated email; the
 * question a sceptical AE asks is "where did that come from", and the answer
 * has to be beside the sentence rather than a click away. Each paragraph sits
 * against the call segments it was written from, in the same Receipt the rest
 * of the product uses — same component, no fork, expandable in place.
 *
 * The fourth paragraph is the one to read. Its receipt is from the 12 January
 * call, six weeks before this one. Priya did not remember that Ravi's fiscal
 * year starts in July, and the draft did. That is retrieval doing something a
 * person cannot, which is a narrower and more defensible claim than "AI writes
 * your email".
 *
 * Nothing sends. The controls are here because leaving them off would dodge
 * the question of what the rep does next, and the line under them says so in
 * the same words the manager queue uses.
 */
export default function FollowUp({
  callId,
  onNext,
}: {
  callId: string;
  onNext?: () => void;
}) {
  const { state, dispatch } = useApp();
  const call = getCallById(callId);
  const draft = call ? getDraftForCall(call) : undefined;
  const account = call ? getAccountForDeal(call.dealId) : undefined;
  const sources = draft ? getDraftSources(draft.dealId) : [];
  const sent = state.emailStatus === "sent";

  if (!call || !draft) {
    return (
      <main className="followup">
        <header className="band">
          <div className="band__inner">
            <h1 className="t-display">No draft for this call</h1>
          </div>
        </header>
        <div className="followup__body">
          <div className="followup__panel">
            <EmptyState title="Nothing to send.">
              This call did not produce a follow-up worth writing. Most of them
              do not, and a draft written for the sake of one is a draft the rep
              has to delete.
            </EmptyState>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="followup">
      <header className="band">
        <div className="band__inner band__inner--split">
          <div>
            <h1 className="t-display">Follow-up, drafted</h1>
            <p className="band__sub">
              {account?.name} · written from the{" "}
              <span className="t-mono">{formatDuration(call.durationMinutes)}</span>{" "}
              call on{" "}
              {/* SECOND PERSON. This read "while Priya was still in the car
                  park" — the screen narrating the user to herself, which is
                  the case-study voice Phase 37 took out of every other screen
                  and missed here. */}
              <span className="t-mono">{formatDay(call.startedAt)}</span>,
              before you were back at your desk.
            </p>
          </div>
          <dl className="band__stats">
            <div className="band__stat">
              <dt>Drafted</dt>
              <dd>{formatTime(draft.draftedAt)}</dd>
            </div>
            <div className="band__stat">
              <dt>Paragraphs</dt>
              <dd>{draft.body.length}</dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="followup__body">
        <article className="followup__panel">
          <div className="draft__meta">
            <div className="draft__line">
              <span className="draft__key">To</span>
              <span className="draft__value">{draft.toName}</span>
            </div>
            <div className="draft__line">
              <span className="draft__key">Subject</span>
              <span className="draft__value">{draft.subject}</span>
            </div>
          </div>

          {/* Paragraph left, its evidence right. The pairing is the argument,
              so they share a row rather than the receipts being collected into
              a footnote block underneath the email. */}
          {draft.body.map((paragraph, index) => {
            const evidence = sources[index] ?? [];
            return (
              <section key={paragraph.slice(0, 32)} className="followup__para">
                <p className="followup__text">{paragraph}</p>
                <div className="followup__sources">
                  {evidence.length > 0 ? (
                    evidence.map((item) => (
                      <Receipt key={item.segmentId} evidence={item} />
                    ))
                  ) : (
                    /* Never expected to render on this fixture. If it ever
                       does, the product has written a sentence nobody said,
                       and the screen says so rather than leaving a gap that
                       reads as a layout bug. */
                    <p className="followup__unsourced">
                      No source on the record for this paragraph.
                    </p>
                  )}
                </div>
              </section>
            );
          })}

          <section className="followup__para">
            <p className="followup__text followup__signoff">{draft.signOff}</p>
            <div />
          </section>

          {/* The restraint argument in miniature. It belongs directly above the
              Send button, because that is the moment the rep is deciding
              whether she trusts it enough not to reread every line. */}
          <p className="followup__restraint">{MERIDIAN_DRAFT_RESTRAINT}</p>

          <div className="draft__actions">
            {sent ? (
              <p className="draft__sent">
                Sent to {draft.toName}. It will show on the deal timeline with
                everything else.
              </p>
            ) : (
              <>
                <Button
                  variant="primary"
                  onClick={() => dispatch({ type: "sendEmail" })}
                >
                  Send
                </Button>
                <Button variant="secondary">Edit</Button>
                <Button variant="ghost">Regenerate</Button>
              </>
            )}
          </div>

          <p className="followup__inert">Nothing sends from this prototype.</p>
        </article>

        {onNext ? (
          <nav className="followup__pager">
            <a href={`#/rep/call/${call.id}`}>Back to the call</a>
            <button type="button" className="followup__next" onClick={onNext}>
              What happens with the signal
            </button>
          </nav>
        ) : null}
      </div>
    </main>
  );
}
