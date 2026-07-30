import { useState } from "react";
import { useApp } from "../state/AppState";
import { Button, EmptyState, Field, Receipt } from "../components/primitives";
import {
  getAccountForDeal,
  getCallById,
  getProposedWrites,
  getSignalsForCall,
  getDraftForCall,
} from "../data";
import type { Signal } from "../data";
import { formatDuration, formatTime } from "../lib/format";

/**
 * Rep capture — mobile, 390 × 844.
 *
 * 4:47pm on Friday 20 February. Priya has finished the Sundaram call, taken two
 * more since, and is walking to her car. She owes four calls' worth of admin and
 * is not going to open Salesforce. This screen has about eight seconds.
 *
 * The order of the three signals is by consequence, not by confidence — all
 * three are high confidence, so ranking by confidence would say nothing. The
 * competitor is first because it is the one that changes what she does next.
 *
 * What this screen deliberately does not contain: a call summary paragraph
 * (the obvious, crowded feature, and not what this moment is for), any score or
 * percentage or gauge, more than one primary action, and any red.
 */

/** Spelled out at these sizes. "3 things" reads like a system message. */
const COUNT_WORDS: Record<number, string> = { 1: "One", 2: "Two", 3: "Three" };

function CaptureSignal({
  signal,
  open,
  onToggle,
}: {
  signal: Signal;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <article className="signal-card">
      <button
        type="button"
        onClick={onToggle}
        className="w-full text-left"
        aria-expanded={open}
      >
        <h3 className="signal-card__headline">{signal.whyItMatters}</h3>
        {open ? null : (
          <span className="signal-card__summary">
            {signal.evidence.timestamp} · {signal.evidence.sourceLabel}
          </span>
        )}
      </button>

      <div className="capture__reveal" data-open={open}>
        <div>
          <div className="signal-card__receipt">
            <Receipt evidence={signal.evidence} />
          </div>
          <p className="signal-card__action">{signal.suggestedAction}</p>
        </div>
      </div>
    </article>
  );
}

export default function RepCapture({
  callId,
  onDecide,
}: {
  callId: string;
  onDecide?: (signalId: string) => void;
}) {
  // The first card is open on arrival; the others are a tap away.
  const { resolveSignal, state } = useApp();
  const [openId, setOpenId] = useState<string | null>(null);
  const [crmOpen, setCrmOpen] = useState(false);

  const call = getCallById(callId);
  const account = call ? getAccountForDeal(call.dealId) : undefined;
  const writes = call ? getProposedWrites(call.dealId) : [];
  const draft = call ? getDraftForCall(call) : undefined;

  /* Derived from the call, in consequence order, minus anything already
     dismissed. Whichever signal comes first is the one that opens — the screen
     no longer assumes it knows which that is. */
  const signals = getSignalsForCall(callId)
    .filter((signal) => !state.dismissed[signal.id])
    .map(resolveSignal);

  const firstId = signals[0]?.id ?? null;
  const openSignal = openId ?? firstId;

  return (
    <div className="device">
      <div className="device__scroll">
        <header className="capture__header">
          <h1 className="capture__account">{account?.name}</h1>
          {call ? (
            <p className="capture__meta">
              {formatDuration(call.durationMinutes)} call ·{" "}
              {formatTime(call.startedAt)} today
            </p>
          ) : null}
          {/* Phase 37 removed the sentence that used to sit here — it was the
              product explaining its own design. The empty <p> it left behind
              was still rendering its 12px margin, which is 12px the frame does
              not have: the follow-up row underneath it was landing half a line
              past the fold and being sliced by the pinned action. */}
        </header>

        {signals.length === 0 ? (
          /* The common case, and the product should sound pleased about it
             rather than empty. Most calls contain nothing worth interrupting
             anyone for. */
          <EmptyState title="Nothing from this call needs you.">
            The CRM is updated and the follow-up is drafted.
          </EmptyState>
        ) : (
          <>
            <p className="capture__orientation">
              {COUNT_WORDS[signals.length] ?? signals.length}{" "}
              {signals.length === 1 ? "thing" : "things"} from this call you'll
              want to know about.
            </p>

            <div className="capture__signals">
              {signals.map((signal) => (
                <CaptureSignal
                  key={signal.id}
                  signal={signal}
                  open={openSignal === signal.id}
                  onToggle={() =>
                    setOpenId((current) =>
                      (current ?? firstId) === signal.id ? "" : signal.id
                    )
                  }
                />
              ))}
            </div>
          </>
        )}

        {/*
          The follow-up, one tap away. It sits above the CRM row because
          writing the email is the job she was dreading on the way to the car,
          and updating the record is the job she was going to skip.
        */}
        {draft ? (
          <a className="capture__followup" href={`#/rep/followup/${callId}`}>
            <span>
              Follow-up drafted ·{" "}
              <span className="t-mono">{draft.body.length}</span> paragraphs
            </span>
            <span className="capture__crm-hint">Read it</span>
          </a>
        ) : null}

        {/*
          Below the fold and quiet. The automatic CRM update is table stakes —
          leading with it would sell a data-entry tool, which is not what this is.
        */}
        <section className="capture__crm">
          <button
            type="button"
            className="capture__crm-toggle"
            onClick={() => setCrmOpen((open) => !open)}
            aria-expanded={crmOpen}
          >
            <span>CRM updated · {writes.length} fields</span>
            <span className="capture__crm-hint">
              {crmOpen ? "Hide" : "See what was written"}
            </span>
          </button>

          <div className="capture__reveal" data-open={crmOpen}>
            <div>
              <div className="capture__crm-writes">
                {writes.map((write) => (
                  <Field
                    key={write.id}
                    label={write.field}
                    value={write.newValue}
                    previousValue={write.previousValue}
                  />
                ))}
                <p className="capture__crm-note">
                  Stage, forecast, probability, and close date were not touched.
                  Those stay yours.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <footer className="capture__footer">
        <Button
          variant="primary"
          disabled={signals.length === 0}
          onClick={() => firstId && onDecide?.(firstId)}
        >
          Decide what happens next
        </Button>
      </footer>
    </div>
  );
}
