import type {
  DismissalReason,
  Disclosure,
  Signal,
  SuppressedSignal,
} from "./types";

/**
 * Signals.
 *
 * Two rules govern everything in this file.
 *
 * 1. Every signal points at something that exists in meridian.ts or
 *    other-deals.ts. Nothing is asserted without a receipt.
 *
 * 2. `evidence` is a snapshot true at `detectedAt`, not a running total. The
 *    buyer-absent signal fires on 20 February and says Shalini has attended none
 *    of three calls, because on 20 February that is the fact. She first appears
 *    on 24 February. The contact record in accounts.ts carries the full
 *    historical count; the signal carries what was true when it fired.
 *
 * `whyItMatters` is one sentence a busy person reads in two seconds. It never
 * uses the word risk, never carries a score, and never leans on a colour to
 * make its point.
 */

/* -------------------------------------------------------------------------- */
/* Sundaram — the four that mattered                                           */
/* -------------------------------------------------------------------------- */

export const MERIDIAN_SIGNALS: Signal[] = [
  {
    id: "sig-sun-competitor",
    dealId: "deal-sundaram",
    type: "competitor_named",
    detectedAt: "2026-02-20T13:31:47+00:00",
    evidence: {
      sourceType: "call",
      sourceLabel: "Sundaram call, 20 Feb",
      timestamp: "00:31:47",
      verbatim:
        "Oh — one thing. Shalini asked me to look at one other option, just for due diligence. Cerebra, I think? Someone in her network uses them. I'm sure it's fine, I just have to be able to say we compared.",
      speaker: "Ravi Menon",
      statedFact: null,
      callId: "call-sun-05",
      segmentId: "seg-05-12",
    },
    whyItMatters:
      "The competitor came from Shalini, who signs — and she has never been on a call with you.",
    suggestedAction:
      "Get twenty minutes with Shalini before the security review. Ravi can make the introduction.",
    confidence: "high",
    escalationWindowHours: 120,
    status: "new",
    disclosure: null,
  },
  {
    id: "sig-sun-buyer-absent",
    dealId: "deal-sundaram",
    type: "buyer_absent",
    detectedAt: "2026-02-20T13:41:00+00:00",
    evidence: {
      sourceType: "crm",
      sourceLabel: "Sundaram contact roles",
      timestamp: "8 Jan – 20 Feb",
      verbatim: null,
      speaker: null,
      statedFact:
        "Invited to three calls since 8 January. Attended none.",
    },
    whyItMatters:
      "Five calls in, and the person who signs has been in the room for none of them.",
    suggestedAction:
      "Ask Ravi to bring Shalini to one short commercial call. Twenty minutes is an easy ask.",
    confidence: "high",
    escalationWindowHours: 120,
    status: "new",
    disclosure: null,
  },
  {
    id: "sig-sun-no-meeting",
    dealId: "deal-sundaram",
    type: "no_next_meeting",
    detectedAt: "2026-02-20T13:41:00+00:00",
    evidence: {
      sourceType: "calendar",
      sourceLabel: "Sundaram calendar",
      timestamp: "20 Feb",
      verbatim: null,
      speaker: null,
      statedFact:
        "No meeting booked after the 20 Feb call. Every previous call ended with the next one in the diary.",
    },
    whyItMatters:
      "Nothing is booked after this call. That has not happened since January.",
    suggestedAction:
      "Send the invite today, while this call is still the last thing they remember.",
    confidence: "high",
    escalationWindowHours: 168,
    status: "new",
    disclosure: null,
  },
  /**
   * Fires four weeks later, in the timeline where nobody intervened. It is here
   * so the before/after comparison has the real thing to render, and so the
   * product's read of a silence is on the record: the reply on 10 March is not
   * treated as contact, because it answers nothing.
   */
  {
    id: "sig-sun-silent",
    dealId: "deal-sundaram",
    type: "thread_silent",
    detectedAt: "2026-03-17T08:00:00+00:00",
    evidence: {
      sourceType: "email",
      sourceLabel: "Sundaram email thread",
      timestamp: "21 Feb – 17 Mar",
      verbatim: "Sorry, slammed. Still working through it internally. Will circle back.",
      speaker: "Ravi Menon",
      statedFact: null,
    },
    whyItMatters:
      "In 24 days the only thing anyone at Sundaram has sent you is one line saying they're busy.",
    suggestedAction:
      "Stop emailing Ravi. Go to Shalini with a reason she would care about.",
    confidence: "high",
    escalationWindowHours: 120,
    status: "new",
    disclosure: null,
  },
];

/* -------------------------------------------------------------------------- */
/* The marginal two                                                            */
/* -------------------------------------------------------------------------- */

/**
 * These exist so the dismissal flow has something honest to operate on.
 *
 * Neither is wrong, exactly. A competitor really was named on a recorded call.
 * There really was no reply for six days. Both are also, in context, nothing —
 * and the product has no way to know that, which is the whole point of building
 * the correction path.
 */
export const MARGINAL_SIGNALS: Signal[] = [
  {
    id: "sig-konkan-no-meeting",
    dealId: "deal-konkan",
    type: "no_next_meeting",
    detectedAt: "2026-02-20T08:00:00+00:00",
    evidence: {
      sourceType: "calendar",
      sourceLabel: "Konkan calendar",
      timestamp: "since 6 Feb",
      verbatim: null,
      speaker: null,
      statedFact:
        "Nothing booked since the redlines went across on 6 Feb. Seventeen days.",
    },
    whyItMatters:
      "Closing in eleven days with nothing in the diary and the contract sitting with their legal team.",
    suggestedAction:
      "Put a signing call in for this week. A redline nobody has a date to discuss is a redline that slips a quarter.",
    confidence: "high",
    escalationWindowHours: 168,
    status: "new",
    disclosure: null,
  },
  {
    id: "sig-ark-competitor",
    dealId: "deal-arka",
    type: "competitor_named",
    detectedAt: "2026-02-18T15:26:12+00:00",
    evidence: {
      sourceType: "call",
      sourceLabel: "Arka call, 18 Feb",
      timestamp: "00:26:12",
      verbatim:
        "A mate of mine at Kavach runs Datamark for this — I've never used it myself.",
      speaker: "Imran Shaikh",
      statedFact: null,
      callId: "call-ark-01",
      segmentId: "seg-hal-02",
    },
    whyItMatters:
      "A competitor was named on the Arka call, by a platform engineer rather than by anyone who decides.",
    suggestedAction:
      "Worth one question to Divya on the 26th. Not worth a pricing response.",
    confidence: "medium",
    escalationWindowHours: 120,
    status: "new",
    disclosure: null,
  },
];

/**
 * The three preset reasons for dismissing a signal.
 *
 * Shared by the disclosure screen and the correction screen so the two cannot
 * drift apart — a rep who dismisses something in one place and reads it back in
 * another must see the same words.
 *
 * There is no "other" and no free-text-only path: a reason the product cannot
 * categorise is a reason it cannot learn from. Free text sits alongside a
 * preset, never instead of one.
 */
export const DISMISSAL_REASONS: { value: DismissalReason; label: string }[] = [
  { value: "already_knew", label: "I already knew — handled it" },
  { value: "misread_context", label: "Misread the context" },
  { value: "not_a_signal", label: "Not a real signal on this deal" },
];

/**
 * What Priya types when she dismisses the Arka signal. Phase 7 renders this
 * as free text she has entered, so it lives in the fixture rather than in JSX.
 */
export const HALBERD_DISMISSAL_NOTE =
  "That was Imran, one of Divya's platform engineers, not a decision maker. He mentions competitors on every call. Divya is the only one who matters here.";

/* -------------------------------------------------------------------------- */
/* Signals on the rest of the team's deals                                     */
/* -------------------------------------------------------------------------- */

export const TEAM_SIGNALS: Signal[] = [
  {
    id: "sig-narmada-stale",
    dealId: "deal-narmada-bello",
    type: "close_date_stale",
    detectedAt: "2026-02-12T08:00:00+00:00",
    evidence: {
      sourceType: "crm",
      sourceLabel: "Narmada CRM field history",
      timestamp: "6 Jan – 12 Feb",
      verbatim: null,
      speaker: null,
      statedFact:
        "Close Date has read 27 February since 6 January. Stage changed twice in that time.",
    },
    whyItMatters:
      "The close date has said 27 February since 6 January while the stage moved twice — one of the two is wrong.",
    suggestedAction:
      "Ask Ananya which date she would defend, then move whichever field is the lie.",
    confidence: "high",
    escalationWindowHours: 168,
    status: "rep_handling",
    disclosure: {
      choice: "rep_handling",
      /*
       * Ananya took this on twelve days ago and the seven days ran out on the
       * 19th. It is in Rohit's queue this Monday because the clock put it
       * there, not because she did — which is the mechanism working, visible
       * without anyone pressing anything.
       */
      chosenAt: "2026-02-12T09:15:00+00:00",
      chosenById: "rep-bose",
      escalatesOn: "2026-02-19T08:00:00+00:00",
      forecastHeldUntil: null,
      openedByManagerAt: null,
      managerSees: "Ananya is working this.",
      dismissalReason: null,
      dismissalNote: null,
    },
  },
  {
    id: "sig-lohit-silent",
    dealId: "deal-lohit-chen",
    type: "thread_silent",
    detectedAt: "2026-02-20T08:00:00+00:00",
    evidence: {
      sourceType: "email",
      sourceLabel: "Lohit email thread",
      timestamp: "11 Feb – 20 Feb",
      verbatim: null,
      speaker: null,
      statedFact:
        "No inbound from anyone at Lohit since 11 February.",
    },
    whyItMatters:
      "Nine days with no reply from anyone at Lohit, on a deal that has a proposal out.",
    suggestedAction:
      "One call to their platform lead. Email has stopped working here.",
    confidence: "high",
    escalationWindowHours: 120,
    status: "dismissed",
    disclosure: {
      choice: "dismissed",
      chosenAt: "2026-02-20T11:40:00+00:00",
      chosenById: "rep-pillai",
      escalatesOn: null,
      forecastHeldUntil: null,
      openedByManagerAt: null,
      managerSees:
        "Sanjay dismissed this on 20 Feb — their whole platform team is on a plant migration until the 27th.",
      dismissalReason: "already_knew",
      dismissalNote:
        "Their platform team is locked in the Plant 2 migration until the 27th. Nikhil told me on the 11th and put it in writing. Picking it back up the week after.",
    },
  },
  {
    id: "sig-kaveri-champion",
    dealId: "deal-tessera-otieno",
    type: "champion_behaviour_change",
    detectedAt: "2026-02-19T14:18:22+00:00",
    evidence: {
      sourceType: "call",
      sourceLabel: "Kaveri call, 19 Feb",
      timestamp: "00:18:22",
      verbatim:
        "Ishita's deep in the audit until March, so I'll drive this from here. Easier than trying to get time with her.",
      speaker: "Rahul Bakshi",
      statedFact: null,
      callId: "call-kav-01",
      segmentId: "seg-kes-03",
    },
    whyItMatters:
      "Their champion has taken the VP who signs out of the loop, and he thinks he is being helpful.",
    suggestedAction:
      "Get Ishita on the next call directly. A deal that routes around its economic buyer for a month is a deal nobody senior has agreed to.",
    confidence: "high",
    escalationWindowHours: 120,
    status: "escalated",
    disclosure: {
      choice: "escalated",
      chosenAt: "2026-02-20T09:30:00+00:00",
      chosenById: "rep-krishnan",
      escalatesOn: null,
      forecastHeldUntil: "2026-03-06",
      /* Rohit opened the recording on Sunday evening, before the Monday
         review. Meera can see that, which is the point — it is the one row in
         the queue that demonstrates the visibility rather than promising it. */
      openedByManagerAt: "2026-02-22T18:40:00+00:00",
      managerSees: "Meera asked you in on 20 Feb.",
      dismissalReason: null,
      dismissalNote: null,
    },
  },
];

/**
 * The choice Priya makes at 4:52pm on 20 February, at the end of Phase 3.
 *
 * Signals above are seeded `new` because that is what is true on the rep's
 * screen the moment the call ends. This is the state the disclosure screen
 * writes and the manager queue reads. Phase 8 applies it as the starting point
 * of the click-through so Rohit's view is populated before the demo begins.
 *
 * `managerSees` deliberately carries no countdown. The number of days remaining
 * is derived from `escalatesOn` at render time — baking "4 days" into a string
 * would make it wrong the moment anything moves.
 */
export const PRIYA_MERIDIAN_DISCLOSURE: Disclosure = {
  choice: "rep_handling",
  chosenAt: "2026-02-20T16:52:00+00:00",
  chosenById: "rep-raghavan",
  escalatesOn: "2026-02-25T13:31:47+00:00",
  forecastHeldUntil: null,
  openedByManagerAt: null,
  managerSees: "Priya is working this.",
  dismissalReason: null,
  dismissalNote: null,
};

/**
 * Detected, and deliberately not shown.
 *
 * Both of these are silences, withheld for different reasons — which is what
 * makes it read as judgement rather than a special case. Annapurna is somebody
 * else's out-of-office. Vasant is our own unanswered obligation: silence is
 * not a signal when you are the one who has not replied.
 */
export const SUPPRESSED_SIGNALS: SuppressedSignal[] = [
  {
    id: "sup-vantage",
    dealId: "deal-annapurna",
    detected: "Silence since 14 Feb — no reply in nine days.",
    notShown:
      "Kavya's automatic reply four minutes later said she was out until the 18th, and the thread has only been live one working day since.",
  },
  {
    id: "sup-ashcombe",
    dealId: "deal-vasant",
    detected: "No reply since 12 Feb — eleven days.",
    notShown:
      "The last message on the thread is ours. They are waiting on the sandbox credentials, so the silence is on our side of the table.",
  },
];

export const ALL_SIGNALS: Signal[] = [
  ...MERIDIAN_SIGNALS,
  ...MARGINAL_SIGNALS,
  ...TEAM_SIGNALS,
];

/**
 * Disclosures already made when the prototype loads, keyed by signal.
 *
 * Priya decided about Sundaram on the Friday afternoon; the manager's Monday
 * has to be populated before anyone clicks anything. Lives here rather than in
 * the state layer because it is a fact about the story, not about the app.
 */
export const SEEDED_DISCLOSURES: Record<string, Disclosure> = {
  "sig-sun-competitor": PRIYA_MERIDIAN_DISCLOSURE,
};
