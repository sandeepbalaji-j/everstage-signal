import type { ReactNode } from "react";

/**
 * The timestamp rule — the signature motif.
 *
 * A 2px vertical rule carrying a mono timestamp at its head. It appears
 * wherever something in this product is time-stamped: evidence, timeline
 * entries, countdowns, the silence gap, the comparison rails.
 *
 * One mark in five places is how a product stops looking generic. It is also
 * the visual argument of the whole thing — every claim here is anchored to a
 * moment, and the mark is that anchoring made physical.
 */
export default function RecordMark({
  timestamp,
  dashed = false,
  children,
}: {
  /** Rendered in mono, in the time hue, at the head of the rule. */
  timestamp?: string;
  /** Withheld evidence: the mark is there, the record is not. */
  dashed?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`record-mark${dashed ? " record-mark--dashed" : ""}`}>
      {timestamp ? <span className="record-mark__stamp">{timestamp}</span> : null}
      <div className="record-mark__body">{children}</div>
    </div>
  );
}
