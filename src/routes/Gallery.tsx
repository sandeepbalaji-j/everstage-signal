import type { ReactNode } from "react";
import {
  AvatarStack,
  Button,
  Divider,
  EmptyState,
  Field,
  Receipt,
  Sheet,
  SignalCard,
  SignalCardCollapsed,
  Timeline,
} from "../components/primitives";
import type { TimelineEntry } from "../components/primitives";
import {
  getCallsForDeal,
  getContactById,
  getDealById,
  getSignalById,
  getSignalsForDeal,
  NOW,
} from "../data";
import { daysRemaining, formatDay, formatDuration, formatMoney } from "../lib/format";

/**
 * The component gallery, appended to /tokens.
 *
 * A development tool. Every string on this page comes out of src/data — if a
 * primitive can only be made to look right with invented copy, it is the wrong
 * primitive.
 */

function Row({
  title,
  note,
  children,
}: {
  title: string;
  note: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-16 border-t border-hairline pt-12">
      <h2 className="text-heading text-ink-display">{title}</h2>
      <p className="mt-1 mb-6 max-w-[62ch] text-secondary text-ink-secondary">
        {note}
      </p>
      {children}
    </section>
  );
}

export default function Gallery() {
  const competitor = getSignalById("sig-sun-competitor");
  const silence = getSignalById("sig-sun-silent");
  const noMeeting = getSignalById("sig-sun-no-meeting");
  const buyerAbsent = getSignalById("sig-sun-buyer-absent");
  const marginal = getSignalById("sig-ark-competitor");
  const handled = getSignalById("sig-kaveri-champion");
  const meridian = getDealById("deal-sundaram");

  if (!competitor || !silence || !noMeeting || !buyerAbsent || !marginal || !meridian) {
    return <EmptyState title="Fixture data is missing." />;
  }

  const ravi = getContactById("con-ravi");
  const sandra = getContactById("con-sandra");
  const karthik = getContactById("con-karthik");

  // The Sundaram rail, built from the record rather than written out: every
  // call, the signals at their detection points, and the silence as a gap.
  const calls = getCallsForDeal("deal-sundaram");
  const signals = getSignalsForDeal("deal-sundaram");

  // Sorted on the ISO timestamp, never on the formatted label — "11 Feb"
  // sorts before "12 Jan" alphabetically.
  const entries = [
    ...calls.map((call) => ({
      at: call.startedAt,
      entry: {
        id: call.id,
        date: formatDay(call.startedAt),
        title: call.title,
        meta: formatDuration(call.durationMinutes),
        kind: "event",
      } satisfies TimelineEntry,
    })),
    ...signals
      .filter((signal) => signal.detectedAt < "2026-03-01")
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

  const rail: TimelineEntry[] = [
    ...entries.slice(0, 6),
    {
      id: "gap",
      date: "",
      title: "24 days, no contact",
      kind: "gap",
    },
    {
      id: silence.id,
      date: formatDay(silence.detectedAt),
      title: silence.whyItMatters,
      kind: "signal",
    },
  ];

  return (
    <div className="mx-auto max-w-[960px] px-8 pb-16">
      <Row
        title="Receipt — call"
        note="The signature component. A 1px rule in a mid grey, not a 4px coloured border: the difference between evidence and a generic callout. Expandable, inline, never a modal — the mundanity of the audit-log question either side of the quote is the argument for how it was missed."
      >
        <div className="max-w-[62ch]">
          <Receipt evidence={competitor.evidence} />
        </div>
      </Row>

      <Row
        title="Receipt — the other three variants"
        note="Email carries a verbatim and a span. Calendar and CRM have no sentence to quote, so they render a stated fact in the same slot against the same rule. The receipt reads identically whatever it is made of."
      >
        <div className="grid gap-8 max-w-[62ch]">
          <Receipt evidence={silence.evidence} />
          <Divider />
          <Receipt evidence={noMeeting.evidence} />
          <Divider />
          <Receipt evidence={buyerAbsent.evidence} />
        </div>
      </Row>

      <Row
        title="Signal card"
        note="Headline is whyItMatters — plain sentence, medium weight, no badge and no colour. Then the receipt, then the suggested action, then the actions behind a hairline. No score, no status chip, no accent bar, and no card inside the card."
      >
        <div className="grid gap-4 max-w-[62ch]">
          <SignalCard
            signal={competitor}
            actions={
              <>
                <Button variant="primary">Decide what happens next</Button>
                <Button variant="ghost">Not a risk</Button>
              </>
            }
          />
          <SignalCardCollapsed signal={noMeeting} />
        </div>
      </Row>

      <Row
        title="Signal card — medium confidence"
        note="The marginal Arka signal renders in exactly the same component at exactly the same weight. The product does not know it is wrong, and dressing a medium-confidence signal differently would be the product pretending it does."
      >
        <div className="max-w-[62ch]">
          <SignalCard signal={marginal} />
        </div>
      </Row>

      <Row
        title="Button"
        note="One size plus compact, three weights. The accent fill appears once per screen; if a layout seems to need two, one of them is a secondary."
      >
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary">Decide what happens next</Button>
          <Button variant="secondary">Book time with Priya</Button>
          <Button variant="ghost">Not now</Button>
          <Button variant="secondary" compact>
            Edit
          </Button>
          <Button variant="ghost" compact>
            Regenerate
          </Button>
          <Button variant="secondary" disabled>
            Sent
          </Button>
        </div>
      </Row>

      <Row
        title="Field"
        note="Monospace on numbers, dates, and durations only. The before → after form strikes the old value through in secondary grey. An empty field is designed rather than blank — Sundaram's Competitor field has been empty for nine weeks and that emptiness is the point."
      >
        <div className="grid grid-cols-4 gap-6 max-w-[62ch]">
          <Field label="Amount" value={formatMoney(meridian.amount)} mono />
          <Field label="Close date" value={formatDay(meridian.closeDate)} mono />
          <Field label="Forecast" value="Commit" />
          <Field label="Competitor" value={meridian.competitor} />
        </div>
        <div className="mt-6 grid gap-4 max-w-[62ch]">
          <Field label="Competitor" value="Cerebra" previousValue="" />
          <Field
            label="Next step"
            value="Get Shalini on a call before the security review"
            previousValue={meridian.nextStep}
          />
        </div>
      </Row>

      <Row
        title="Timeline"
        note="A hairline circle for an event, a hairline diamond for a signal — never a coloured dot, never a glow. The silence renders as a break in the rail carrying one label, because on this deal the gap is the finding."
      >
        <div className="max-w-[62ch]">
          <Timeline entries={rail} />
        </div>
      </Row>

      <Row
        title="Avatar stack"
        note="Initials only. Someone invited who did not come renders as a dashed, unfilled circle — the whole single-threaded problem visible in a 24px row."
      >
        <div className="grid gap-4">
          <AvatarStack
            attendees={[ravi, karthik]
              .filter((c) => c !== undefined)
              .map((c) => ({ id: c.id, initials: c.initials, name: c.name }))}
            label="On the 20 Feb call"
          />
          {sandra ? (
            <AvatarStack
              attendees={[
                { id: sandra.id, initials: sandra.initials, name: sandra.name, absent: true },
              ]}
              label={`${sandra.name} — invited to ${sandra.callsInvited}, attended none by 20 Feb`}
            />
          ) : null}
        </div>
      </Row>

      <Row
        title="Sheet"
        note="Bottom sheet for the mobile screen. Drag handle, plain scrim, no backdrop blur. One of only two things in the system that carries a shadow, because it genuinely floats."
      >
        <div className="relative h-[280px] overflow-hidden rounded-card border border-hairline bg-sunken">
          <Sheet open title="CRM updated · 3 fields">
            <div className="grid gap-4">
              <Field label="Competitor" value="Cerebra" previousValue="" />
              <Field label="Stage" value="Negotiation" mono={false} />
            </div>
          </Sheet>
        </div>
      </Row>

      <Row
        title="Empty state"
        note="Text only. Most empty states here are good news, and the copy says so rather than treating an empty list as something the rep failed to fill in."
      >
        <EmptyState title="Nothing needs you this week.">
          Four deals were checked this morning. None of them have moved in a way
          worth your time.
        </EmptyState>
      </Row>

      <Row
        title="Derived countdown"
        note="The days remaining on a rep-handled signal are computed from escalatesOn at render time. Baking the number into a fixture string would make it wrong the moment anything moved."
      >
        <div className="font-mono text-mono text-ink-secondary">
          {handled?.disclosure?.escalatesOn
            ? `${handled.disclosure.managerSees} ${daysRemaining(
                NOW,
                handled.disclosure.escalatesOn
              )}.`
            : null}
        </div>
      </Row>
    </div>
  );
}
