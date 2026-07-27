/**
 * The guided tour.
 *
 * Seven concrete instances of the general routes declared in App.tsx. The paths
 * are real addresses, not slide numbers — every one of them resolves whether the
 * tour is running or not, which is what keeps this a presentation layer over a
 * browsable application rather than the application itself.
 *
 * THIS IS THE ONE PLACE IN THE BUILD WHERE COPY ADDRESSES A REVIEWER. The
 * constraint everywhere else — the product never explains itself inside itself —
 * holds precisely because the tour is not inside the product: turn it off and
 * every sentence in this file leaves the screen, along with the step counter and
 * the arrow keys.
 *
 * The notes still describe the DEAL rather than the design. A sentence whose
 * subject is the product belongs in docs/thinking.md even here.
 */

export type TourStep = {
  /** The address this step lands on. */
  path: string;
  /** Short title, shown beside the counter. */
  label: string;
  /**
   * What there is to look at. THREE RENDERED LINES in the 440px card, and the
   * card reserves exactly that height so it does not resize between steps — see
   * `.tour__note`. The last step's note is written to TWO, because its handoff
   * line takes the third.
   */
  note: string;
};

/**
 * The opening card. It is the first thing a reviewer meets, because the previous
 * entry point was an underlined link in the sidebar foot that nobody found — and
 * a walkthrough nobody starts is a walkthrough that does not exist.
 */
export const TOUR_INTRO = {
  eyebrow: "Everstage Signal",
  title: "Sundaram Logistics, ₹72,00,000, lost over nine weeks.",
  lede: "Every warning sign was sitting in a system Anvaya Observe already pays for. A competitor was named for four seconds at 00:31:47 on a Friday, and nobody heard it.",
  body: "The tour follows that one deal from the call that produced the signal through to the manager's Monday morning. Nothing is locked while it runs. Leave at any point and you are left where you stand.",
  meta: "Seven steps · about three minutes",
  start: "Start the guided tour",
  skip: "Explore on your own",
} as const;

/**
 * The handoff, appended to the last step rather than replacing it — the tour
 * ends by giving the product back, and the pipeline is where a rep starts a day.
 */
export const TOUR_FINISH = {
  note: "Every screen here has an address of its own.",
  action: "Explore on your own",
} as const;

export const TOUR: TourStep[] = [
  {
    path: "/rep/call/call-sun-05",
    label: "After the call",
    note: "4:47 on Friday. Three things from the Sundaram call are waiting on Priya's phone, each carrying the line that produced it.",
  },
  /* The follow-up sits next to the moment it is written. It is the brief's
     loudest rep pain and it was previously reachable only by wandering. */
  {
    path: "/rep/followup/call-sun-05",
    label: "The follow-up",
    note: "The follow-up is already drafted, and every paragraph cites something that was actually said on a call.",
  },
  {
    path: "/rep/signal/sig-sun-competitor/decide",
    label: "What happens with this",
    note: "She chooses how this reaches Rohit and how soon, but not whether. Her commission figure is the same under all three.",
  },
  /* THE COMPARISON MOVES FOURTH, from last.
     Last assumed a reviewer who finishes. Reviewers skim, and this is the
     argument: 26 days against 5, on one scale, legible in about four seconds.
     Fourth puts it immediately after the disclosure decision that produces the
     shorter of the two spans, so it reads as the consequence of the choice
     just made rather than as a closing slide nobody reached. */
  {
    path: "/compare",
    label: "The same nine weeks, twice",
    note: "Twenty-six days from the signal existing to anyone acting on it, against five. Same nine weeks, one scale.",
  },
  {
    path: "/rep/deal/deal-sundaram",
    label: "What it did for her",
    note: "The fields written while she was on other calls, and the gap where twenty-four days of silence sat unremarked.",
  },
  {
    path: "/manager/queue",
    label: "Ten minutes before the pipeline review",
    note: "Rohit's Monday: five deals that need a decision, ordered by how little time is left to act.",
  },
  {
    path: "/rep/signal/sig-ark-competitor/correct",
    label: "When it gets one wrong",
    note: "Arka's competitor mention was a false positive. This is the correction, and where it lands.",
  },
];
