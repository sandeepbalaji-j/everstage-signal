import type { QueueItem } from "./types";

/**
 * Rohit's Monday morning.
 *
 * It is 8:50am on Monday 23 February. His pipeline review starts at nine. He
 * has eight reps and around 150 deals, which is thirty seconds each, and last
 * quarter Sundaram got eleven of them.
 *
 * This is a queue of four decisions, not a dashboard. Four is the design. If it
 * ever grows a fifth row it should be because something was removed.
 */

/**
 * The moment every screen treats as now.
 *
 * A constant, not state. Every countdown and relative date computes from this
 * against the escalatesOn dates already in the disclosure data, which is why
 * different deals show different remaining days without anything manufacturing
 * the effect.
 */
export const NOW = "2026-02-23T08:50:00+00:00";

export const MANAGER_QUEUE: QueueItem[] = [
  {
    dealId: "deal-sundaram",
    signalId: "sig-sun-competitor",
    whatHappened:
      "A competitor was named on Friday's call, and it came from the VP who signs — someone Anvaya has never spoken to.",
    recommendedIntervention:
      "Get in front of Shalini Verma. She's the economic buyer, she introduced the competitor, and she has never had a real conversation with us.",
    actions: ["Book time with Priya", "Draft intro to Shalini", "Not now"],
  },
  {
    dealId: "deal-tessera-otieno",
    signalId: "sig-kaveri-champion",
    whatHappened:
      "Kaveri's champion has taken their VP out of the loop until March, and Meera asked you in on Friday.",
    recommendedIntervention:
      "Take the next call yourself and bring Ishita Sen into it. Meera has asked for exactly this and given you everything.",
    actions: ["Join the next call", "Draft note to Ishita", "Not now"],
  },
  {
    dealId: "deal-narmada-bello",
    signalId: "sig-narmada-stale",
    whatHappened:
      "Narmada has been closing on 27 February since the first week of January, and the stage has moved twice underneath it.",
    recommendedIntervention:
      "Ask Ananya which of the two dates she would defend in front of the VP, and move the other one.",
    actions: ["Ask Ananya which date holds", "Not now"],
  },
  {
    dealId: "deal-lohit-chen",
    signalId: "sig-lohit-silent",
    whatHappened:
      /* The trailing "and his reason is on the record" moved to the queue's
         status line in Phase 21, where it belongs — leaving it here said the
         same thing twice on the same row, and inferred a pronoun the fixtures
         never establish. The reason itself renders in full underneath. */
      "Nine days of silence on a deal with a proposal out. Sanjay dismissed it.",
    recommendedIntervention:
      "Nothing this week. Worth a look on the 28th if the thread is still quiet.",
    actions: ["Look again on the 28th", "Not now"],
  },
];

/**
 * The forecast line under the queue. One sentence of text, no chart.
 *
 * $1,640,000 is what Rohit is currently carrying against a $1.8M quarter.
 * $268,000 of it sits on the four deals above. If all four go the wrong way he
 * lands at $1,372,000, which is 76% — and he will find that out in the last
 * fortnight of the quarter, when there is nothing left to replace it with.
 */
export const TEAM_FORECAST = {
  managerId: "mgr-deshpande",
  quota: 18_00_00_000,
  currentForecast: 16_40_00_000,
  amountOnFlaggedDeals: 2_68_00_000,
  forecastIfFlaggedDealsResolveBadly: 13_72_00_000,
} as const;
