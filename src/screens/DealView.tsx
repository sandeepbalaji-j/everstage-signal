import {
  Button,
  CrmRecord,
  EmptyState,
  Receipt,
  Timeline,
} from "../components/primitives";
import { useApp } from "../state/AppState";
import type { TimelineEntry } from "../components/primitives";
import {
  getAccountForDeal,
  getCallById,
  getCallsForDeal,
  getCrmRecord,
  getDraftedEmail,
  getDealById,
  getEmailsForDeal,
  getRetrievedFacts,
  getSignalsForDeal,
} from "../data";
import { formatDay, formatDuration, formatMoney } from "../lib/format";

/**
 * Rep payback — desktop, 1440.
 *
 * The next morning. This screen answers one question and it is the question the
 * whole product lives or dies on: what did this thing actually do for me.
 *
 * Without this screen the prototype is surveillance with good typography.
 *
 * Left column is three things done for her, each editable. Right column is the
 * deal, nine weeks of it, with the silence rendered as a hole in the rail.
 *
 * Not here, on purpose: a dashboard header with KPI tiles, any chart, and a
 * sidebar — the shell arrives in Phase 8.
 */

/** The morning after the call. */
const NOW = "2026-02-21T09:10:00+00:00";

/** Small counts are words. The same table the capture screen already uses. */
const COUNT_WORDS = ["", "One", "Two", "Three", "Four"];

export default function DealView({
  dealId,
  onNext,
}: {
  dealId: string;
  onNext?: () => void;
}) {
  const { state, dispatch } = useApp();
  const account = getAccountForDeal(dealId);
  const draft = getDraftedEmail(dealId);
  const facts = getRetrievedFacts(dealId);
  const sent = state.emailStatus === "sent";
  const deal = getDealById(dealId);
  /* The three panels in the left column, counted by whether they have anything
     in them. The header says how many, so it cannot say three above two empty
     states. */
  const done = [draft, getCrmRecord(dealId).length > 0, facts.length > 0].filter(
    Boolean
  ).length;
  /* The day the earliest retrieved fact was said, read off the call it cites
     rather than written into the heading. */
  const factCall = facts[0]?.evidence.callId
    ? getCallById(facts[0].evidence.callId)
    : undefined;
  const factDay = factCall ? formatDay(factCall.startedAt) : null;

  // The rail, built from the record. Calls, emails, and signals interleaved on
  // their real timestamps, then the silence.
  const calls = getCallsForDeal(dealId);
  const emails = getEmailsForDeal(dealId);
  const signals = getSignalsForDeal(dealId);

  const dated = [
    ...calls.map((call) => ({
      at: call.startedAt,
      entry: {
        id: call.id,
        date: formatDay(call.startedAt),
        title: call.title,
        meta: `${formatDuration(call.durationMinutes)}${
          call.loggedNote ? "" : " · not logged"
        }`,
        kind: "event",
      } satisfies TimelineEntry,
    })),
    ...emails
      .filter((email) => email.sentAt <= NOW)
      .map((email) => ({
        at: email.sentAt,
        entry: {
          id: email.id,
          date: formatDay(email.sentAt),
          title: email.subject,
          meta: email.direction === "inbound" ? "From Ravi" : "Sent",
          kind: "event",
        } satisfies TimelineEntry,
      })),
    ...signals
      .filter((signal) => signal.detectedAt <= NOW)
      .map((signal) => ({
        at: signal.detectedAt,
        entry: {
          id: signal.id,
          date: formatDay(signal.detectedAt),
          title: signal.whyItMatters,
          kind: "signal",
        } satisfies TimelineEntry,
      })),
  ]
    .sort((a, b) => a.at.localeCompare(b.at))
    .map(({ entry }) => entry);

  /*
   * What happens next. Same component, opposite conclusion depending on the
   * deal: Arka closes with a pricing walkthrough already in the diary, which
   * is why dismissing its competitor signal is obviously right rather than
   * merely asserted. Sundaram closes with a hole.
   */
  const rail: TimelineEntry[] = [
    ...dated,
    deal?.nextMeetingAt
      ? {
          id: "next-booked",
          date: formatDay(deal.nextMeetingAt),
          /* The next step often names its own date, which the date column
             already shows. Strip the trailing one. */
          title: deal.nextStep.replace(/,\s*\d{1,2} \w{3}$/, ""),
          meta: "booked",
          kind: "event" as const,
        }
      : {
          id: "gap-ahead",
          date: "",
          title: "Nothing booked after this",
          kind: "gap" as const,
        },
  ];

  return (
    <main className="payback">
      {/* Two anchors, not one: the name on the left, the money on the right. */}
      <header className="band">
        <div className="band__inner band__inner--split">
          <div>
            <h1 className="t-display">{account?.name}</h1>
            {/* COUNTED, NOT ASSERTED. "Three things" was a literal, and this
                screen is parameterised — on Arka there is no draft and nothing
                retrieved, so the header promised three things above a panel
                saying there is no draft and a panel saying nothing has been
                retrieved yet. The count is the panels that actually have
                something in them. */}
            <p className="band__sub">
              {done === 0
                ? "Nothing on this deal has needed writing up yet. The record below is as it stands."
                : `${COUNT_WORDS[done] ?? done} ${
                    done === 1 ? "thing" : "things"
                  } done while you were on other calls. ${
                    done === 1
                      ? "Editable, and not sent."
                      : "All of them editable, none of them sent."
                  }`}
            </p>
          </div>
          {deal ? (
            <span className="band__figure">{formatMoney(deal.amount)}</span>
          ) : null}
        </div>
      </header>

      <div className="payback__columns">
        <div>
          {/* ---------------------------------------------------- the draft */}
          <section className="payback__section">
            <div className="payback__section-head">
              <h2 className="payback__section-title">Follow-up, drafted</h2>
              {/* A STATUS FOR A THING THAT EXISTS. "Not sent" was printed
                  unconditionally, so a deal with no draft got a panel headed
                  "Follow-up, drafted / Not sent" over the words "No draft for
                  this one." The status describes a draft; with no draft there
                  is nothing for it to describe. */}
              {draft ? (
                <p className="payback__section-note">
                  {sent ? "Sent" : "Not sent"}
                </p>
              ) : null}
            </div>

            {draft ? (
              <div className="draft">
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

                <div className="draft__body">
                  {draft.body.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                  ))}
                  <p>{draft.signOff}</p>
                </div>

                <div className="draft__actions">
                  {sent ? (
                    <p className="draft__sent">
                      Sent to {draft.toName}. It will show on the deal timeline
                      with everything else.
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
              </div>
            ) : (
              <EmptyState title="No draft for this one.">
                Nothing on this deal has produced a follow-up worth writing yet.
              </EmptyState>
            )}
          </section>

          {/* --------------------------------------------- the CRM record */}
          <section className="payback__section">
            <div className="payback__section-head">
              <h2 className="payback__section-title">The record</h2>
              <p className="payback__section-note">
                As it stands in the CRM
                <br />
                right now.
              </p>
            </div>

            {/*
              The record itself, not a list of changes. A list of changes says
              "trust us, we wrote something"; the record says which half of the
              opportunity this product touches and which half it will not.
            */}
            {/* Keep and Edit live inside the component now, because they change the
                row's own state and a control whose effect is somewhere else is
                how the old inert pair happened. */}
            <CrmRecord dealId={dealId} />
          </section>

          {/* -------------------------------------------- the emotional bit */}
          <section className="payback__section">
            <div className="payback__section-head">
              <h2 className="payback__section-title">Before your next call</h2>
              {/* THE DATE IS THE FIRST FACT'S, AND THE NOTE ONLY EXISTS IF
                  THERE IS ONE. "Said on 12 January" was a literal from
                  Sundaram's fixture printed on every deal, so a deal with
                  nothing retrieved carried a note asserting something was said
                  on a specific day directly above "Nothing retrieved yet." */}
              {factDay ? (
                <p className="payback__section-note">
                  Said on {factDay}.
                  <br />
                  Never made it into the record.
                </p>
              ) : null}
            </div>

            {facts.length === 0 ? (
              <EmptyState title="Nothing retrieved yet.">
                Once there are a few calls on this deal, anything worth
                remembering from them will surface here.
              </EmptyState>
            ) : null}

            <div className="facts">
              {facts.map((fact) => (
                <div key={fact.id} className="facts__item">
                  <p className="facts__summary">{fact.summary}</p>
                  <Receipt evidence={fact.evidence} />
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* ------------------------------------------------------ the deal */}
        <aside className="payback__right">
          <div className="payback__section-head">
            <h2 className="payback__section-title">Nine weeks</h2>
          </div>
          <Timeline entries={rail} />
        </aside>
      </div>

      <div className="payback__next">
        <Button variant="secondary" onClick={onNext}>
          See what Rohit gets
        </Button>
      </div>
    </main>
  );
}
