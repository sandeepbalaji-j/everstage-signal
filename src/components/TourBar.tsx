import { useState } from "react";
import { Button } from "./primitives";
import { TOUR, TOUR_FINISH } from "../data/tour";

/**
 * The guided tour, as a floating card in the bottom-right corner.
 *
 * IT WAS A FULL-WIDTH BAR AND THAT WAS THE MISTAKE. A 122px dark band running
 * edge to edge is not a presentation layer over the product, it is a wall in
 * front of it — it cut every screen off at the bottom, took the whole width to
 * carry two lines of text, and pushed its own navigation to the extreme bottom
 * edge of the viewport at 11px in a muted grey, which is the least legible place
 * in a browser window. The complaint that the navigation "almost looks
 * invisible" was a complaint about position as much as about contrast.
 *
 * A corner card fixes both. It occupies about a quarter of the width, so the
 * product is visible beside it rather than under it; and because it is small,
 * everything in it can be full-strength — the counter, the label, the sentence
 * and seven numbered steps at a size worth reading.
 *
 * IT STAYS DARK. --chrome is the one thing separating the tour from the product
 * it is narrating, and a white panel floating over white panels would read as a
 * screen the product owns. This is the last dark surface in the system besides
 * the device staging area.
 *
 * AND IT COLLAPSES. The honest answer to "it blocks the interface" is not only
 * to make it smaller but to let a viewer put it away without losing their place,
 * so the card folds to a pill carrying the step count. Nothing about the tour
 * ends; the narration just stops taking up room.
 */
export default function TourBar({
  index,
  onGo,
  onExit,
  onFinish,
}: {
  /** Index into TOUR of the step currently on screen. */
  index: number;
  onGo: (path: string) => void;
  /** Stops narrating and leaves the viewer where they are. */
  onExit: () => void;
  /** Ends the tour and hands the viewer the pipeline. */
  onFinish: () => void;
}) {
  const [open, setOpen] = useState(true);
  const step = TOUR[index]!;
  const last = index === TOUR.length - 1;

  if (!open) {
    return (
      <aside className="tour tour--peek" aria-label="Guided tour">
        <button
          type="button"
          className="tour__peek"
          onClick={() => setOpen(true)}
          aria-expanded="false"
        >
          <span className="tour__peek-label">Guided tour</span>
          <span className="tour__step">
            {index + 1} / {TOUR.length}
          </span>
        </button>
      </aside>
    );
  }

  return (
    <aside className="tour" aria-label="Guided tour">
      <div className="tour__head">
        <span className="tour__step">
          {index + 1} / {TOUR.length}
        </span>
        <span className="tour__label">{step.label}</span>
        <button
          type="button"
          className="tour__collapse"
          onClick={() => setOpen(false)}
          aria-expanded="true"
          aria-label="Collapse the tour"
          title="Collapse"
        >
          <span className="tour__collapse-bar" aria-hidden="true" />
        </button>
      </div>

      {/* The last step keeps its OWN sentence. Replacing it with a completion
          card would mean the one screen showing the product being wrong is the
          one screen the tour never narrates — the handoff is an extra line. */}
      <p className="tour__note">
        {step.note}
        {last ? <span className="tour__handoff">{TOUR_FINISH.note}</span> : null}
      </p>

      {/* Seven numbered steps, and every one of them is a real control. A track
          that looks clickable and is not is worse than no track, and a reviewer
          who wants step 4 again should not press Back three times to get it.
          The number is the label because seven titles do not fit a 440px card;
          the title attribute and the accessible name both carry the words. */}
      <ol className="tour__track">
        {TOUR.map((item, i) => (
          <li key={item.path} className="tour__seg">
            <button
              type="button"
              className={`tour__seg-btn${i <= index ? " tour__seg-btn--done" : ""}`}
              aria-current={i === index ? "step" : undefined}
              aria-label={`Step ${i + 1}: ${item.label}`}
              title={item.label}
              onClick={() => onGo(item.path)}
            >
              {i + 1}
            </button>
          </li>
        ))}
      </ol>

      <div className="tour__controls">
        <button type="button" className="tour__exit" onClick={onExit}>
          Exit
        </button>
        <Button
          variant="secondary"
          compact
          disabled={index === 0}
          onClick={() => onGo(TOUR[index - 1]!.path)}
        >
          Back
        </Button>
        {last ? (
          <button type="button" className="tour__next" onClick={onFinish}>
            {TOUR_FINISH.action}
          </button>
        ) : (
          <button
            type="button"
            className="tour__next"
            onClick={() => onGo(TOUR[index + 1]!.path)}
          >
            Next
          </button>
        )}
      </div>
    </aside>
  );
}
