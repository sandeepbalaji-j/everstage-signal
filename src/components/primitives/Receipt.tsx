import { useState } from "react";
import { getTranscriptContext } from "../../data";
import type { Evidence } from "../../data";

/**
 * The Receipt.
 *
 * Every claim this product makes arrives with its source attached. This
 * renders that source, and it is never decorative — it is the reason a busy,
 * mildly sceptical rep believes the sentence above it.
 *
 * Four variants, one shape:
 *   call      timestamp, verbatim, speaker — expandable to the surrounding
 *             conversation, inline, never a modal
 *   email     date or span, verbatim, sender
 *   calendar  no verbatim; a stated fact, because a meeting that was never
 *             booked has no sentence to quote
 *   crm       no verbatim; a stated fact
 *
 * Expansion matters more than it looks. The quote on its own is not damning —
 * four seconds wrapped in reassurance. Seeing the audit-log question either
 * side of it is how the rep decides whether the product is right, and it is
 * also the honest answer to "how did I miss that".
 */
export default function Receipt({
  evidence,
  onExpand,
}: {
  evidence: Evidence;
  onExpand?: (expanded: boolean) => void;
}) {
  const [expanded, setExpanded] = useState(false);

  const expandable =
    evidence.sourceType === "call" && evidence.segmentId !== undefined;
  const context =
    expanded && evidence.segmentId
      ? getTranscriptContext(evidence.segmentId, 3)
      : [];

  function toggle() {
    const next = !expanded;
    setExpanded(next);
    onExpand?.(next);
  }

  return (
    <div className="receipt">
      <div className="receipt__source">
        {evidence.timestamp} · {evidence.sourceLabel}
      </div>

      {expanded && context.length > 0 ? (
        <div className="receipt__context">
          {context.map((segment, index) => (
            <div
              key={segment.id}
              className="receipt__segment"
              data-cited={segment.id === evidence.segmentId}
              /* Distance from the cited line drives the stagger, so context
                 unfolds outward from the quote rather than top-down. */
              style={
                {
                  "--stagger": Math.abs(
                    index - context.findIndex((s) => s.id === evidence.segmentId)
                  ),
                } as React.CSSProperties
              }
            >
              <span className="receipt__segment-time">{segment.timestamp}</span>
              <span>
                <span className="receipt__segment-speaker">
                  {segment.speakerName}
                </span>
                {segment.text}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="receipt__body">
            {evidence.verbatim ? (
              evidence.verbatim
            ) : (
              <span className="receipt__fact">{evidence.statedFact}</span>
            )}
          </div>
          {evidence.speaker ? (
            <div className="receipt__attribution">— {evidence.speaker}</div>
          ) : null}
        </>
      )}

      {expandable ? (
        <button type="button" className="receipt__expand" onClick={toggle}>
          {expanded ? "Hide the rest of the call" : "Show what was said around this"}
        </button>
      ) : null}
    </div>
  );
}
