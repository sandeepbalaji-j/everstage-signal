import type { ReactNode } from "react";

/**
 * Timeline — a vertical rail with dated entries.
 *
 * Carries the deal history in Phase 4 and the before/after comparison in
 * Phase 8.
 *
 * Two marker kinds. An event is a small hairline circle. A signal is a small
 * hairline diamond — not a coloured dot, not a glow, because the moment a
 * signal gets a colour the product has started scoring deals.
 *
 * A gap entry is the important one. Twenty-four days of nothing renders as a
 * visible break in the rail carrying one label, so the silence is legible
 * before anyone reads a word. On this deal, the gap is the finding.
 */

export type TimelineEntry = {
  id: string;
  /** Rendered as given — formatting is the caller's job. */
  date: string;
  title: ReactNode;
  meta?: ReactNode;
  kind?: "event" | "signal" | "gap";
};

export default function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <div className="timeline">
      {entries.map((entry) => {
        const kind = entry.kind ?? "event";
        return (
          <div
            key={entry.id}
            className={`timeline__entry${
              kind === "gap" ? " timeline__entry--gap" : ""
            }`}
          >
            <div className="timeline__date">{kind === "gap" ? "" : entry.date}</div>
            <div className="timeline__rail">
              <div
                className={`timeline__marker${
                  kind === "signal" ? " timeline__marker--signal" : ""
                }`}
              />
            </div>
            <div className="timeline__body">
              {entry.title}
              {entry.meta ? (
                <span className="timeline__meta">{entry.meta}</span>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}
