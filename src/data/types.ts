/**
 * The vocabulary of the prototype.
 *
 * Everything the UI ever renders is one of these. If a screen needs a value
 * that has no home here, the type is wrong — extend it rather than hardcoding
 * the value into JSX.
 *
 * Dates are ISO 8601. Display formatting ("20 Feb", "00:31:47") happens at the
 * component boundary, never in the fixture.
 */

/* -------------------------------------------------------------------------- */
/* People                                                                      */
/* -------------------------------------------------------------------------- */

export interface RepProfile {
  id: string;
  name: string;
  initials: string;
  role: "Account Executive";
  managerId: string;
  /** Per quarter, in whole rupees. */
  quota: number;
  openDealCount: number;
  /** Closed-won against quota this quarter, as a fraction. 0.86 is 86%. */
  attainment: number;
  /**
   * Booked this quarter, in rupees. Attainment is this plus whatever sits in
   * Commit — which is why removing a deal from Commit moves the number, and why
   * telling the truth is expensive.
   */
  closedWonToDate: number;
  tenureYears: number;
}

export interface ManagerProfile {
  id: string;
  name: string;
  initials: string;
  role: "Sales Manager";
  /** Combined quota across the team, per quarter. */
  teamQuota: number;
  repIds: string[];
}

/* -------------------------------------------------------------------------- */
/* Accounts and deals                                                          */
/* -------------------------------------------------------------------------- */

export interface Account {
  id: string;
  name: string;
  industry: string;
  employeeCount: number;
}

/**
 * Where a contact sits in the deal. `economic_buyer` is the one that matters
 * most — a deal where the economic buyer has never been in the room is
 * single-threaded no matter how warm the champion is.
 */
export type ContactRole =
  | "champion"
  | "economic_buyer"
  | "technical_evaluator"
  | "procurement";

export interface Contact {
  id: string;
  accountId: string;
  name: string;
  initials: string;
  title: string;
  role: ContactRole;
  /** Calls this contact was invited to, and the subset they actually attended. */
  callsInvited: number;
  callsAttended: number;
  /** Null if they have never attended anything. */
  lastAttendedAt: string | null;
}

export type DealStage =
  | "qualification"
  | "discovery"
  | "pilot"
  | "proposal"
  | "negotiation"
  | "closed_won"
  | "closed_lost";

/**
 * What the rep is telling their manager this deal is worth. This is the field
 * the whole product is about: it is a judgement, nothing verifies it, and the
 * rep's commission is computed from it.
 */
export type ForecastCategory = "pipeline" | "best_case" | "commit" | "closed";

/**
 * New business, expansion, or renewal.
 *
 * Not central to the argument, and present because its absence is noticeable:
 * a rep scanning nineteen rows expects it, renewals behave differently from
 * new logos, and a book with no renewals in it looks synthetic.
 */
export type DealType = "new_business" | "expansion" | "renewal";

export interface Deal {
  id: string;
  accountId: string;
  ownerId: string;
  name: string;
  amount: number;
  stage: DealStage;
  forecastCategory: ForecastCategory;
  dealType: DealType;
  /** 0–100, as the CRM stores it. */
  probability: number;
  closeDate: string;
  /** Empty string when the field has never been filled — the Sundaram case. */
  competitor: string;
  nextStep: string;
  lastActivityAt: string;
  /**
   * The next booked meeting, or null.
   *
   * Null is not missing data — it is the finding. A deal in Negotiation with
   * nothing in the diary is the strongest single predictor of a deal that is
   * quietly over, and it is not a field any CRM asks a rep to fill in. It sits
   * in the pipeline table as a plain fact with no colour and no icon.
   */
  nextMeetingAt: string | null;
  createdAt: string;
  /** Logged calls, emails, and meetings. Scales with stage. */
  activityCount: number;
}

/* -------------------------------------------------------------------------- */
/* The raw material — what the signals are made of                             */
/* -------------------------------------------------------------------------- */

export interface CallRecord {
  id: string;
  dealId: string;
  title: string;
  startedAt: string;
  durationMinutes: number;
  /** Contact ids plus rep ids. */
  attendeeIds: string[];
  /** What the rep typed into the CRM afterwards, if anything. */
  loggedNote: string | null;
  /**
   * When the product wrote this call up, or null if it did not.
   *
   * Distinct from `loggedNote`, which is what the REP typed. The gap between
   * the two columns is the whole documentation argument: on 20 February Priya
   * logged nothing and the record still got written.
   */
  recordWrittenAt: string | null;
  /**
   * One line describing what went into the CRM off the back of this call.
   *
   * Note what these never say: Stage, Forecast Category, Probability, Close
   * Date. The product does not touch the four fields the rep's commission is
   * computed from, and the weekly review panel states that out loud.
   */
  recordSummary: string | null;
}

export interface TranscriptSegment {
  id: string;
  callId: string;
  /** Offset from the start of the recording, "HH:MM:SS". */
  timestamp: string;
  speakerId: string;
  speakerName: string;
  text: string;
}

export type EmailDirection = "outbound" | "inbound";

export interface EmailEvent {
  id: string;
  dealId: string;
  direction: EmailDirection;
  sentAt: string;
  fromName: string;
  toName: string;
  subject: string;
  body: string;
}

export interface CalendarEvent {
  id: string;
  dealId: string;
  title: string;
  startsAt: string;
  durationMinutes: number;
  attendeeNames: string[];
}

export interface CRMFieldChange {
  id: string;
  dealId: string;
  field: string;
  previousValue: string;
  newValue: string;
  changedAt: string;
  changedBy: string;
}

/* -------------------------------------------------------------------------- */
/* Signals                                                                     */
/* -------------------------------------------------------------------------- */

export type SignalType =
  | "competitor_named"
  | "buyer_absent"
  | "no_next_meeting"
  | "thread_silent"
  | "close_date_stale"
  | "champion_behaviour_change";

export type EvidenceSourceType = "call" | "email" | "calendar" | "crm";

/**
 * The receipt. Every claim the product makes carries one, and it is never
 * decorative — it is the reason the rep believes the claim at all.
 *
 * `verbatim` is null for sources where there is no sentence to quote. A
 * calendar gap is a stated fact, not a quotation, and the UI renders it
 * differently rather than inventing a sentence.
 */
export interface Evidence {
  sourceType: EvidenceSourceType;
  /** Human label for the source, e.g. "Sundaram call, 20 Feb". */
  sourceLabel: string;
  /** "00:31:47" for a call offset, "21 Feb – 17 Mar" for a span. */
  timestamp: string;
  verbatim: string | null;
  speaker: string | null;
  /**
   * What the receipt shows when there is no sentence to quote.
   *
   * A calendar gap and an untouched CRM field are facts, not quotations. The
   * receipt renders this instead of a verbatim, and the two are mutually
   * exclusive: exactly one of `verbatim` and `statedFact` is non-null.
   */
  statedFact: string | null;
  /** Set when the source is a call, so the receipt can expand in place. */
  callId?: string;
  segmentId?: string;
}

/**
 * What the rep chose to do about a signal.
 *
 * The rep controls the form and the timing. She does not control whether the
 * signal exists — there is no option here that suppresses it, and there must
 * never be one.
 */
export type DisclosureChoice = "rep_handling" | "escalated" | "dismissed";

export type DismissalReason =
  | "already_knew"
  | "misread_context"
  | "not_a_signal";

export interface Disclosure {
  choice: DisclosureChoice;
  chosenAt: string;
  chosenById: string;
  /**
   * `rep_handling` only: the signal escalates to the manager automatically on
   * this date whether or not the rep acts. This is what makes the choice a
   * choice about form, not about visibility.
   */
  escalatesOn: string | null;
  /**
   * `escalated` only: how long the forecast category is protected while the rep
   * works the problem. Asking for help does not cost her the number.
   */
  forecastHeldUntil: string | null;
  /**
   * When the manager opened the recording, or null if they have not.
   *
   * The manager can ALWAYS open it. That is what Gong, Chorus and Clari do, and
   * a product in this category that pretended otherwise would be describing a
   * world its buyer does not live in. What the rep gets instead is the other
   * half of the same fact: she can see that he opened it, and when.
   *
   * Mutual visibility rather than a lock. It is a weaker guarantee and a more
   * honest one — and it is the guarantee that survives contact with an admin
   * who can turn permissions on anyway.
   */
  openedByManagerAt: string | null;
  /** The single line the manager's queue row shows under this choice. */
  managerSees: string;
  dismissalReason: DismissalReason | null;
  dismissalNote: string | null;
}

export type SignalStatus = "new" | "rep_handling" | "escalated" | "dismissed";

/**
 * There is no 'low' confidence. Below the display floor the product says
 * nothing rather than guessing — a wrong flag costs more than a missed one,
 * because three of them and the rep stops reading.
 */
export type SignalConfidence = "high" | "medium";

export interface Signal {
  id: string;
  dealId: string;
  type: SignalType;
  detectedAt: string;
  evidence: Evidence;
  /** One sentence, plain language, no jargon. Read in two seconds. */
  whyItMatters: string;
  suggestedAction: string;
  confidence: SignalConfidence;
  /**
   * How long the rep has before this reaches the manager on its own.
   *
   * A flat window for every signal type was crude: a competitor introduced by
   * the person who signs is not the same event as a missing calendar entry, and
   * treating them identically is what gets a product dismissed by the people
   * who use it. See ESCALATION_WINDOW_HOURS in src/data/index.ts for the rule.
   *
   * THE CLOCK RUNS FROM `detectedAt`, NOT FROM THE REP'S DECISION. If it ran
   * from the decision, deferring the decision would defer the escalation, and
   * "she can never push the window out" would be false. She can shorten it by
   * escalating now. She cannot restart it by looking away.
   */
  escalationWindowHours: number;
  status: SignalStatus;
  disclosure: Disclosure | null;
}

/* -------------------------------------------------------------------------- */
/* What the product does for the rep                                           */
/* -------------------------------------------------------------------------- */

/**
 * The CRM fields Signal is allowed to write.
 *
 * All seven are descriptive: they record what was said. None of them is a
 * judgement about how the deal is going, which is the line REFUSED_FIELDS
 * draws on the other side.
 */
export type CrmFieldKey =
  | "next_step"
  | "contact_roles"
  | "competitor"
  | "pain_metrics"
  | "decision_criteria"
  | "blockers"
  | "call_summary";

/**
 * The four Signal never writes, on any deal, ever.
 *
 * These are the fields the rep's commission is computed from. Writing them
 * automatically would make this surveillance wearing a helpful face, and the
 * UI states the refusal rather than leaving it to be inferred.
 */
export type RefusedFieldKey =
  | "stage"
  | "forecast_category"
  | "probability"
  | "close_date";

/**
 * One field, written off one call.
 *
 * Field-level on purpose. "Technical qualification answers logged" is the
 * artifact reps already produce and nobody reads — a longer notes field is not
 * the problem being solved. A manager forecasts off Next Step, Contact Roles
 * and Competitor, so those are what the product has to be able to name.
 */
export interface CrmWrite {
  id: string;
  field: CrmFieldKey;
  dealId: string;
  callId: string;
  /** Null when the field had never been filled — the Sundaram Competitor case. */
  previousValue: string | null;
  newValue: string;
  writtenAt: string;
  editedByRep: boolean;
}

/**
 * A CRM write the product has already made, shown to the rep so she can change
 * it.
 *
 * Note what is not in this list and never will be: Stage, Forecast Category,
 * Probability, and Close Date. The product does not touch the four fields the
 * rep's commission is computed from. Writing those automatically would make
 * this surveillance wearing a helpful face.
 */
export interface ProposedCRMWrite {
  id: string;
  dealId: string;
  field: string;
  previousValue: string;
  newValue: string;
  /** The signal this write came from, so the rep can trace it back. */
  sourceSignalId: string | null;
}

/**
 * Something said earlier in the deal that the rep has forgotten and would want
 * before the next conversation.
 *
 * This is the payback. Nothing here required Priya to remember anything, and no
 * amount of diligence on her part would have surfaced it nine weeks later — the
 * line was said once, on a Tuesday in January, and logged as twenty-two words.
 */
export interface RetrievedFact {
  id: string;
  dealId: string;
  /** One line, in the rep's terms, about why this is worth knowing now. */
  summary: string;
  evidence: Evidence;
}

export interface DraftEmail {
  id: string;
  dealId: string;
  toName: string;
  subject: string;
  /** Paragraphs. Rendered in full — never truncated behind a "view" link. */
  body: string[];
  signOff: string;
  /** When the product drafted it. */
  draftedAt: string;
  /** When the rep sent it, or null if it is still sitting in the draft. */
  sentAt: string | null;
  /** True when the rep changed the text before sending. */
  editedByRep?: boolean;
}

/**
 * What the product did for the rep across her whole book in the last seven
 * days. Counted from the fixture, never stored — see getWeeklyWorkSummary.
 */
export interface WeeklyWorkSummary {
  callsHeld: number;
  recordsWritten: number;
  followUpsDrafted: number;
  followUpsSent: number;
  /** Rounded to the nearest half hour. */
  estimatedHoursSaved: number;
}

/**
 * Something the product detected and decided not to show.
 *
 * This is the confidence floor as an artifact rather than a claim. Any silence
 * detector can fire on "no reply for six days"; the interesting question is
 * whether it knows when six days of silence means nothing. Showing the rep what
 * was withheld, and why, is the only way she can audit that judgement — and it
 * is the hardest quality to demonstrate in an AI product, because restraint
 * looks like absence unless you name it.
 */
export interface SuppressedSignal {
  id: string;
  dealId: string;
  /** What the detector saw. */
  detected: string;
  /** Why it was not worth her attention. One sentence, specific. */
  notShown: string;
}

/* -------------------------------------------------------------------------- */
/* Manager view                                                                */
/* -------------------------------------------------------------------------- */

export interface QueueItem {
  dealId: string;
  signalId: string;
  /** One plain sentence: what happened. Not a summary of the signal object. */
  whatHappened: string;
  /** Specific enough to act on this morning. */
  recommendedIntervention: string;
  /**
   * What Rohit can do about it, in order. None of these is a primary action —
   * the product ranks the queue for him and then stops. Deciding which of four
   * decisions matters most is his job, and a blue button would be the product
   * pretending otherwise.
   */
  actions: string[];
}

/* -------------------------------------------------------------------------- */
/* Commission — the mechanism that makes honesty expensive today               */
/* -------------------------------------------------------------------------- */

/**
 * Mirrors Everstage's existing Crystal feature: a live payout forecast computed
 * from the rep's own pipeline. It already exists in the product, which is
 * precisely why lowering a forecast category is visibly expensive.
 */
export interface CommissionImpact {
  repId: string;
  dealId: string;
  quota: number;
  /** Fraction of quota. 1.04 is 104%. */
  attainmentWithDeal: number;
  attainmentWithoutDeal: number;
  /** The accelerator kicks in here. */
  acceleratorThreshold: number;
  baseRate: number;
  acceleratedRate: number;
  payoutWithDeal: number;
  payoutWithoutDeal: number;
  /** payoutWithDeal − payoutWithoutDeal. */
  payoutDelta: number;
}
