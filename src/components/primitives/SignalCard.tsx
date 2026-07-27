import type { ReactNode } from "react";
import Receipt from "./Receipt";
import type { Signal } from "../../data";
import { formatWindow } from "../../lib/format";

/**
 * Signal card.
 *
 * The headline is `whyItMatters` — a plain sentence, body size, medium weight.
 * It is not a risk label, it carries no badge, and it is never coloured. What
 * makes it land is that it is true and the receipt underneath proves it.
 *
 * Deliberately absent, and they should stay absent: any numeric score, any
 * coloured status, any accent bar down the side, and any card nested inside
 * this one. The actions are separated by a hairline, not by a second surface.
 */
export default function SignalCard({
  signal,
  actions,
}: {
  signal: Signal;
  actions?: ReactNode;
}) {
  return (
    <article className="signal-card">
      <h3 className="signal-card__headline">{signal.whyItMatters}</h3>

      <div className="signal-card__receipt">
        <Receipt evidence={signal.evidence} />
      </div>

      <p className="signal-card__action">{signal.suggestedAction}</p>

      {/* Said before she decides, not after. The window varies by signal, so
          it has to be on the signal. */}
      <p className="signal-card__window">
        goes to your manager in {formatWindow(signal.escalationWindowHours)}{" "}
        unless you resolve it
      </p>

      {actions ? <div className="signal-card__actions">{actions}</div> : null}
    </article>
  );
}

/**
 * The collapsed form: headline plus a one-line summary of where the claim came
 * from. The whole row is the target, so it works under a thumb.
 */
export function SignalCardCollapsed({
  signal,
  onExpand,
}: {
  signal: Signal;
  onExpand?: () => void;
}) {
  return (
    <button
      type="button"
      className="signal-card signal-card--collapsed"
      onClick={onExpand}
    >
      <span className="signal-card__headline">{signal.whyItMatters}</span>
      <span className="signal-card__summary">
        {signal.evidence.timestamp} · {signal.evidence.sourceLabel}
      </span>
    </button>
  );
}
