import { useEffect } from "react";
import { Button } from "./primitives";
import { TOUR, TOUR_INTRO } from "../data/tour";

/**
 * The opening card.
 *
 * The tour used to be opt-in from an underlined text link in the sidebar foot,
 * which is a fine place for a control a reviewer already knows exists and a poor
 * place for the only thing that explains the order to read seven screens in. So
 * the choice is now put in front of the viewer once, on arrival, and BOTH
 * answers are offered at the same weight of legibility: take the tour, or go
 * straight to the pipeline.
 *
 * It does not appear when the URL carries a deep link. Someone opening
 * `#/manager/queue` from a deck has already said where they are going, and a
 * modal in front of that is a modal in the way.
 *
 * Escape resolves to "explore on your own" rather than to nothing, because a
 * dialog whose dismissal has no meaning is a dialog that should not be modal.
 */
export default function TourIntro({
  onStart,
  onSkip,
}: {
  onStart: () => void;
  onSkip: () => void;
}) {
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onSkip();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onSkip]);

  return (
    <div className="intro" role="dialog" aria-modal="true" aria-labelledby="intro-title">
      <div className="intro__panel">
        {/* The length sits with the identity rather than in the action row.
            Three controls plus a duration on one 560px line wrapped the skip
            link through its own underline, and a duration is something a
            reviewer wants BEFORE they read the offer, not beside the button. */}
        <div className="intro__head">
          <span className="intro__eyebrow">{TOUR_INTRO.eyebrow}</span>
          <span className="intro__meta">{TOUR_INTRO.meta}</span>
        </div>
        <h1 className="intro__title" id="intro-title">
          {TOUR_INTRO.title}
        </h1>
        <p className="intro__lede">{TOUR_INTRO.lede}</p>
        <p className="intro__body">{TOUR_INTRO.body}</p>

        {/* The steps are listed rather than counted. "Seven steps" is a length;
            the seven labels are a shape, and a reviewer deciding whether to
            spend three minutes is deciding about the shape. */}
        <ol className="intro__steps">
          {TOUR.map((step, index) => (
            <li key={step.path} className="intro__step">
              <span className="intro__step-index">{index + 1}</span>
              <span className="intro__step-label">{step.label}</span>
            </li>
          ))}
        </ol>

        <div className="intro__actions">
          <Button variant="primary" autoFocus onClick={onStart}>
            {TOUR_INTRO.start}
          </Button>
          <button type="button" className="intro__skip" onClick={onSkip}>
            {TOUR_INTRO.skip}
          </button>
        </div>
      </div>
    </div>
  );
}
