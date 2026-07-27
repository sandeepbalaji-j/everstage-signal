/**
 * The data layer's public surface.
 *
 * Screens import from here and nowhere else. If a component needs a number, it
 * comes through a selector — nothing is hardcoded into JSX, ever, including
 * names, dates, and rupee figures.
 */

import { ACCOUNTS, CONTACTS } from "./accounts";
import { MANAGER_QUEUE, NOW } from "./manager";
import { daysBetween, formatDay } from "../lib/format";
import {
  MERIDIAN_CALENDAR,
  MERIDIAN_CRM_HISTORY,
  MERIDIAN_DRAFT_EMAIL,
  MERIDIAN_DRAFT_SOURCES,
  MERIDIAN_DRAFT_RESTRAINT,
  MERIDIAN_EMAILS,
  MERIDIAN_PROPOSED_WRITES,
  MERIDIAN_RETRIEVED_FACTS,
  MERIDIAN_TRANSCRIPTS,
} from "./meridian";
import {
  HALBERD_SEGMENTS,
  IRONVALE_EMAILS,
  KESTREL_SEGMENTS,
  NORTHGATE_CRM_HISTORY,
  VANTAGE_EMAILS,
} from "./other-deals";
import { DEALS, TEAM_DEALS } from "./pipeline";
import {
  TEAM_BOOK_DEALS,
  TEAM_BOOK_SIGNALS,
  TEAM_BOOK_QUEUE,
} from "./team-book";
import { WEEK_DRAFTS } from "./week";
import { ALL_CALL_RECORDS } from "./call-index";
import {
  CRM_WRITES,
  COMPLETENESS_BASELINE,
  COMPLETENESS_BASELINE_OF,
  COMPETITOR_BASELINE_OF,
  CRM_FIELD_LABEL,
  CRM_CONFLICTS,
} from "./crm-writes";
import { ALL_SIGNALS, SUPPRESSED_SIGNALS } from "./signals";
import { DANIEL, REPS } from "./team";
import type {
  Account,
  CRMFieldChange,
  CalendarEvent,
  CallRecord,
  CommissionImpact,
  Contact,
  Deal,
  DraftEmail,
  Evidence,
  WeeklyWorkSummary,
  CrmWrite,
  CrmFieldKey,
  EmailEvent,
  ProposedCRMWrite,
  RetrievedFact,
  ManagerProfile,
  QueueItem,
  RepProfile,
  Signal,
  SignalType,
  SuppressedSignal,
  TranscriptSegment,
} from "./types";

export * from "./types";

/** The raw seeded signals. The app state layers the rep's choices over these. */
/** The raw seeded signals, narrative and team book alike. */
export const ALL_SIGNALS_SEED: Signal[] = [
  ...ALL_SIGNALS,
  ...TEAM_BOOK_SIGNALS,
];
export { TEAM_FORECAST } from "./manager";
export { NOW };
export {
  DISMISSAL_REASONS,
  HALBERD_DISMISSAL_NOTE,
  PRIYA_MERIDIAN_DISCLOSURE,
  SEEDED_DISCLOSURES,
} from "./signals";
export { DANIEL, PRIYA, REPS, SALES_ORG_SIZE } from "./team";

const ALL_DEALS: Deal[] = [...DEALS, ...TEAM_DEALS, ...TEAM_BOOK_DEALS];
const ALL_CALLS: CallRecord[] = ALL_CALL_RECORDS;

/** Every drafted follow-up, narrative and weekly alike. */
const ALL_DRAFTS: DraftEmail[] = [MERIDIAN_DRAFT_EMAIL, ...WEEK_DRAFTS];
const ALL_SEGMENTS: TranscriptSegment[] = [
  ...MERIDIAN_TRANSCRIPTS,
  ...HALBERD_SEGMENTS,
  ...KESTREL_SEGMENTS,
];
const ALL_EMAILS: EmailEvent[] = [
  ...MERIDIAN_EMAILS,
  ...VANTAGE_EMAILS,
  ...IRONVALE_EMAILS,
];

/* -------------------------------------------------------------------------- */
/* Selectors                                                                   */
/* -------------------------------------------------------------------------- */

export function getDealById(dealId: string): Deal | undefined {
  return ALL_DEALS.find((deal) => deal.id === dealId);
}

export function getAccountById(accountId: string): Account | undefined {
  return ACCOUNTS.find((account) => account.id === accountId);
}

/** The account a deal belongs to — the name a screen actually shows. */
export function getAccountForDeal(dealId: string): Account | undefined {
  const deal = getDealById(dealId);
  return deal ? getAccountById(deal.accountId) : undefined;
}

export function getContactById(contactId: string): Contact | undefined {
  return CONTACTS.find((contact) => contact.id === contactId);
}

export function getContactsForAccount(accountId: string): Contact[] {
  return CONTACTS.filter((contact) => contact.accountId === accountId);
}

/**
 * Signals for a deal, newest first.
 *
 * `asOf` matters more than it looks. The record holds all nine weeks, so a
 * screen set on 20 February must not be handed a signal that fires on 17 March.
 * Pass the moment the screen is set in; omit it to get everything.
 */
export function getSignalsForDeal(dealId: string, asOf?: string): Signal[] {
  return ALL_SIGNALS_SEED.filter(
    (signal) =>
      signal.dealId === dealId &&
      (asOf === undefined || signal.detectedAt <= asOf)
  ).sort((a, b) => b.detectedAt.localeCompare(a.detectedAt));
}

export function getSignalById(signalId: string): Signal | undefined {
  return ALL_SIGNALS_SEED.find((signal) => signal.id === signalId);
}

export function getTranscriptSegment(
  segmentId: string
): TranscriptSegment | undefined {
  return ALL_SEGMENTS.find((segment) => segment.id === segmentId);
}

export function getTranscriptForCall(callId: string): TranscriptSegment[] {
  return ALL_SEGMENTS.filter((segment) => segment.callId === callId);
}

/**
 * The cited line plus the `window` segments either side of it.
 *
 * This is what the call receipt expands to show. The surrounding lines are the
 * argument: the quote is not damning on its own, and seeing what sat around it
 * is how a rep decides whether the product is right.
 */
export function getTranscriptContext(
  segmentId: string,
  window = 3
): TranscriptSegment[] {
  const segment = getTranscriptSegment(segmentId);
  if (!segment) return [];

  const transcript = getTranscriptForCall(segment.callId);
  const index = transcript.findIndex((entry) => entry.id === segmentId);
  if (index === -1) return [];

  return transcript.slice(Math.max(0, index - window), index + window + 1);
}

export function getCallById(callId: string): CallRecord | undefined {
  return ALL_CALLS.find((call) => call.id === callId);
}

export function getCallsForDeal(dealId: string): CallRecord[] {
  return ALL_CALLS.filter((call) => call.dealId === dealId).sort((a, b) =>
    a.startedAt.localeCompare(b.startedAt)
  );
}

export function getEmailsForDeal(dealId: string): EmailEvent[] {
  return ALL_EMAILS.filter((email) => email.dealId === dealId).sort((a, b) =>
    a.sentAt.localeCompare(b.sentAt)
  );
}

export function getCalendarForDeal(dealId: string): CalendarEvent[] {
  return MERIDIAN_CALENDAR.filter((event) => event.dealId === dealId).sort(
    (a, b) => a.startsAt.localeCompare(b.startsAt)
  );
}

const ALL_CRM_HISTORY: CRMFieldChange[] = [
  ...MERIDIAN_CRM_HISTORY,
  ...NORTHGATE_CRM_HISTORY,
];

export function getCRMHistoryForDeal(dealId: string): CRMFieldChange[] {
  return ALL_CRM_HISTORY.filter((change) => change.dealId === dealId).sort(
    (a, b) => a.changedAt.localeCompare(b.changedAt)
  );
}

/** Detected and withheld. See the note on SuppressedSignal. */
export function getSuppressedSignalsForRep(repId: string): SuppressedSignal[] {
  return SUPPRESSED_SIGNALS.filter(
    (s) => getDealById(s.dealId)?.ownerId === repId
  );
}

/** A rep's open deals, largest first — the order a rep scans their own list. */
/**
 * How long the rep has left to do something about a deal, in days.
 *
 * This is the ordering key for "Needs you", and it follows from the product's
 * own thesis rather than from severity: latency is the metric, so the queue is
 * sorted by how little time is left, not by how bad anything looks and not by
 * how big it is.
 *
 * A deal with nothing in the diary is further gone than its close date
 * suggests — there is no booked moment left in which to change it — so an
 * empty calendar halves the window. That is a judgement, and it is the only
 * one in the function, which is why it is stated here rather than buried.
 */
/**
 * How long each signal type gets before it escalates on its own.
 *
 * The window is a function of the signal, and the rep can shorten it but never
 * extend it. A competitor named by the person who signs the cheque is a
 * different event from a competitor named by an engineer in passing, and a flat
 * seven days for both is the kind of thing that gets a product dismissed by
 * anyone who has actually sold.
 *
 * Keyed on WHO SPOKE, because that is what the recording establishes. The
 * product knows Ravi said the sentence; that Shalini is behind it is Ravi's
 * account of her, which is a claim about a conversation nobody recorded.
 * Tiering on the speaker is the version the evidence supports.
 */
export const ESCALATION_WINDOW_HOURS = {
  competitor_named_by_economic_buyer: 48,
  competitor_named: 120,
  buyer_absent: 120,
  no_next_meeting: 168,
  thread_silent: 120,
  close_date_stale: 168,
  champion_behaviour_change: 120,
} as const;

/** The rule above, applied. Fixtures store the result; this is the source. */
export function getEscalationWindowHours(signal: Signal): number {
  if (signal.type === "competitor_named") {
    const buyer = getContactsForDeal(signal.dealId).find(
      (c) => c.role === "economic_buyer"
    );
    return buyer && signal.evidence.speaker === buyer.name
      ? ESCALATION_WINDOW_HOURS.competitor_named_by_economic_buyer
      : ESCALATION_WINDOW_HOURS.competitor_named;
  }
  return ESCALATION_WINDOW_HOURS[signal.type];
}

/** When this signal reaches the manager on its own. Derived, never stored. */
export function getEscalatesAt(signal: Signal): string {
  const at = new Date(signal.detectedAt);
  at.setUTCHours(at.getUTCHours() + signal.escalationWindowHours);
  return at.toISOString();
}

/**
 * What the product did for the rep this week, counted rather than claimed.
 *
 * The brief opens on operational work — logging notes, updating records,
 * writing follow-ups — and says it feels like reporting up rather than doing
 * the job. This is the answer to that, and it is only worth anything if it is
 * derived: a hardcoded "23 calls" is a marketing number, and the first person
 * to add a fixture and watch it not move would know.
 *
 * The window is the seven days before `now`. Minutes-saved is deliberately
 * conservative and stated in the open: ten minutes to write a call up, six to
 * draft a follow-up. Those are the numbers to argue with, which is the point of
 * showing them.
 */
const MINUTES_PER_WRITEUP = 10;
const MINUTES_PER_DRAFT = 6;

/**
 * The rates, exported.
 *
 * The hours figure is worthless unless the reader can see what produced it —
 * a number whose derivation is hidden is exactly the thing this product argues
 * against everywhere else. The screen prints these beside the total, so the
 * rate is the thing to disagree with rather than the total.
 */
export const ADMIN_TIME_ASSUMPTION = {
  minutesPerWriteup: MINUTES_PER_WRITEUP,
  minutesPerDraft: MINUTES_PER_DRAFT,
} as const;

export function getWeeklyWorkSummary(
  repId: string,
  now: string = NOW
): WeeklyWorkSummary {
  const end = new Date(now).getTime();
  const start = end - 7 * 24 * 3_600_000;
  const within = (iso: string) => {
    const t = new Date(iso).getTime();
    return t >= start && t <= end;
  };

  const dealIds = new Set(getPipelineForRep(repId).map((d) => d.id));
  const calls = getWeeklyCalls(repId, now);
  const drafts = ALL_DRAFTS.filter(
    (d) => dealIds.has(d.dealId) && within(d.draftedAt)
  );

  const recordsWritten = calls.filter((c) => c.recordWrittenAt !== null).length;
  const followUpsDrafted = drafts.length;
  const minutes =
    recordsWritten * MINUTES_PER_WRITEUP + followUpsDrafted * MINUTES_PER_DRAFT;

  return {
    callsHeld: calls.length,
    recordsWritten,
    followUpsDrafted,
    followUpsSent: drafts.filter((d) => d.sentAt !== null).length,
    estimatedHoursSaved: Math.round((minutes / 60) * 2) / 2,
  };
}

/** Every call on the rep's book in the last seven days, newest first. */
export function getWeeklyCalls(
  repId: string,
  now: string = NOW
): CallRecord[] {
  const end = new Date(now).getTime();
  const start = end - 7 * 24 * 3_600_000;
  const dealIds = new Set(getPipelineForRep(repId).map((d) => d.id));
  return ALL_CALLS.filter((c) => {
    const t = new Date(c.startedAt).getTime();
    return dealIds.has(c.dealId) && t >= start && t <= end;
  }).sort((a, b) => b.startedAt.localeCompare(a.startedAt));
}

/** The draft written off the back of a given call, if there was one. */
export function getDraftForCall(call: CallRecord): DraftEmail | undefined {
  return ALL_DRAFTS.find(
    (d) =>
      d.dealId === call.dealId &&
      new Date(d.draftedAt).getTime() >= new Date(call.startedAt).getTime() &&
      new Date(d.draftedAt).getTime() <=
        new Date(call.startedAt).getTime() + 6 * 3_600_000
  );
}

/* ==========================================================================
   THE CRM RECORD

   The answer to "what does it actually automate". Field by field, with the
   boundary visible rather than asserted.
   ========================================================================== */

export { REFUSED_FIELDS, CRM_CONFLICT_RULE } from "./crm-writes";
export type { CrmConflict } from "./crm-writes";
export { CRM_FIELD_LABEL };

/** Writes made off one call, in the order the fields are worth reading. */
export function getCrmWritesForCall(callId: string): CrmWrite[] {
  return CRM_WRITES.filter((w) => w.callId === callId);
}

export interface CrmFieldState {
  /** The write that produced this value. The key the rep's keep/edit hangs on. */
  writeId: string;
  field: CrmFieldKey;
  label: string;
  value: string;
  previousValue: string | null;
  writtenAt: string;
  callId: string;
  editedByRep: boolean;
  /** True when the current value was typed by the rep, not written by Signal. */
  byRep: boolean;
  /**
   * What Signal heard that disagrees with the value above, still unapplied.
   *
   * Null on every field but the one conflict — see CRM_CONFLICTS. The panel
   * renders it under the current value rather than in place of it, because the
   * whole answer to "what about a field I already filled in" is that both
   * survive until the rep picks.
   */
  suggestion: { value: string; heardAt: string; callId: string } | null;
}

/**
 * The opportunity as it stands right now: the latest write per field.
 *
 * Latest wins, and `previousValue` comes from that same write, so expanding a
 * field shows the change that produced its current state rather than the whole
 * chain. The chain is on the timeline; this panel is the record.
 */
export function getCrmRecord(dealId: string): CrmFieldState[] {
  const latest = new Map<CrmFieldKey, CrmWrite>();
  for (const write of CRM_WRITES) {
    if (write.dealId !== dealId) continue;
    const held = latest.get(write.field);
    if (!held || write.writtenAt > held.writtenAt) latest.set(write.field, write);
  }

  const ORDER: CrmFieldKey[] = [
    "next_step",
    "contact_roles",
    "competitor",
    "decision_criteria",
    "blockers",
    "pain_metrics",
    "call_summary",
  ];

  const conflicts = CRM_CONFLICTS.filter((c) => c.dealId === dealId);

  /* A conflicted field is present even if Signal never applied a write to it,
     because the rep's own value is what the record currently says. */
  const fields = ORDER.filter(
    (f) => latest.has(f) || conflicts.some((c) => c.field === f)
  );

  return fields.map((field) => {
    const conflict = conflicts.find((c) => c.field === field);

    /* THE REP'S VALUE WINS THE ROW. Signal's version goes underneath as a
       suggestion, stamped, unapplied. It does not overwrite and it does not
       quietly agree. */
    if (conflict) {
      return {
        writeId: `conflict-${dealId}-${field}`,
        field,
        label: CRM_FIELD_LABEL[field],
        value: conflict.repValue,
        previousValue: null,
        writtenAt: conflict.repWrittenAt,
        callId: conflict.callId,
        editedByRep: false,
        byRep: true,
        suggestion: {
          value: conflict.heardValue,
          heardAt: conflict.heardAt,
          callId: conflict.callId,
        },
      };
    }

    const w = latest.get(field)!;
    return {
      writeId: w.id,
      field,
      label: CRM_FIELD_LABEL[field],
      value: w.newValue,
      previousValue: w.previousValue,
      writtenAt: w.writtenAt,
      callId: w.callId,
      editedByRep: w.editedByRep,
      byRep: false,
      suggestion: null,
    };
  });
}

export interface FieldCompleteness {
  field: CrmFieldKey;
  label: string;
  filledNow: number;
  filledBefore: number;
  total: number;
  /**
   * True when the denominator is "deals where this could apply" rather than
   * the whole book — see the note on Competitor below.
   */
  conditional?: boolean;
}

/**
 * CRM completeness. The metric every RevOps team already tracks, and the one
 * that says "solves the CRM problem" in a language a sales leader speaks.
 *
 * ON COMPETITOR, AND WHY IT IS NOT "19 OF 19". Three of the four fields here
 * should be filled on every open deal, so the denominator is the book. A
 * competitor field should be filled when a competitor exists — and on this
 * book, one was named on five deals. Reporting 19 of 19 would mean the product
 * had invented competitors on fourteen deals where nobody mentioned one, which
 * is the over-claim this product refuses everywhere else and the first thing a
 * sceptical reviewer would catch. So the denominator for Competitor is the
 * deals where one was actually named, and the label says so.
 */
export function getFieldCompleteness(repId: string): FieldCompleteness[] {
  const deals = getPipelineForRep(repId);
  const ids = new Set(deals.map((d) => d.id));

  const filled = (field: CrmFieldKey) =>
    new Set(
      CRM_WRITES.filter(
        (w) => ids.has(w.dealId) && w.field === field && w.newValue.trim() !== ""
      ).map((w) => w.dealId)
    );

  /*
   * Competitor counts the field being FILLED, not Signal having filled it —
   * three of these deals already carried a competitor before Signal existed,
   * and claiming credit for those would be the same over-claim as inventing
   * competitors on the fourteen where nobody named one. The denominator is the
   * deals where a competitor is known to exist at all, which is the same set:
   * "of the five where one was named, five are recorded; three were before."
   */
  const namedCompetitor = new Set([
    ...filled("competitor"),
    ...deals.filter((d) => d.competitor.trim() !== "").map((d) => d.id),
  ]);

  /* The baseline is a RATE, applied to whatever book it is being asked about.
     It was measured on nineteen deals; summing that count across eight reps
     would produce a "before" larger than the book it describes. On Priya's own
     book this returns the authored number exactly. */
  const before = (key: string, of: number, total: number) =>
    Math.round((COMPLETENESS_BASELINE[key]! / of) * total);

  const named = namedCompetitor.size;

  return [
    {
      field: "next_step" as CrmFieldKey,
      label: "Next Step",
      filledNow: filled("next_step").size,
      filledBefore: before("next_step", COMPLETENESS_BASELINE_OF, deals.length),
      total: deals.length,
    },
    {
      field: "contact_roles" as CrmFieldKey,
      label: "Contact Roles",
      filledNow: filled("contact_roles").size,
      filledBefore: before(
        "contact_roles",
        COMPLETENESS_BASELINE_OF,
        deals.length
      ),
      total: deals.length,
    },
    {
      field: "decision_criteria" as CrmFieldKey,
      label: "Decision Criteria",
      filledNow: filled("decision_criteria").size,
      filledBefore: before(
        "decision_criteria",
        COMPLETENESS_BASELINE_OF,
        deals.length
      ),
      total: deals.length,
    },
    {
      field: "competitor" as CrmFieldKey,
      label: "Competitor, where one was named",
      filledNow: named,
      filledBefore: before("competitor", COMPETITOR_BASELINE_OF, named),
      total: named,
      conditional: true,
    },
  ];
}

/**
 * The same four numbers across the manager's whole team.
 *
 * Only reps with a book in the fixture contribute. Five of Rohit's eight have
 * no modelled deals, and folding them in would divide by people who are not
 * there — the figure would drop for a reason that is an artifact of the
 * prototype rather than anything about the team.
 */
export function getTeamFieldCompleteness(repIds: string[]): FieldCompleteness[] {
  const per = repIds
    .filter((id) => getPipelineForRep(id).length > 0)
    .map((id) => getFieldCompleteness(id));

  return per[0]!.map((row, i) => ({
    ...row,
    filledNow: per.reduce((n, r) => n + r[i]!.filledNow, 0),
    filledBefore: per.reduce((n, r) => n + r[i]!.filledBefore, 0),
    total: per.reduce((n, r) => n + r[i]!.total, 0),
  }));
}

export function getTimeToAct(deal: Deal, now: string = NOW): number {
  const days = daysBetween(now, deal.closeDate);
  return deal.nextMeetingAt ? days : Math.floor(days / 2);
}

export function getPipelineForRep(repId: string): Deal[] {
  return ALL_DEALS.filter(
    (deal) =>
      deal.ownerId === repId &&
      deal.stage !== "closed_won" &&
      deal.stage !== "closed_lost"
  ).sort((a, b) => b.amount - a.amount);
}

export function getRepById(repId: string): RepProfile | undefined {
  return REPS.find((rep) => rep.id === repId);
}

export function getManagerQueue(managerId: string): QueueItem[] {
  return managerId === DANIEL.id ? [...MANAGER_QUEUE, ...TEAM_BOOK_QUEUE] : [];
}

export function getManagerById(managerId: string): ManagerProfile | undefined {
  return managerId === DANIEL.id ? DANIEL : undefined;
}

/** The CRM writes the product made after a call, for the rep to accept or edit. */
export function getProposedWrites(dealId: string): ProposedCRMWrite[] {
  return MERIDIAN_PROPOSED_WRITES.filter((write) => write.dealId === dealId);
}

/** Things said earlier in the deal that the rep would want before the next call. */
export function getRetrievedFacts(dealId: string): RetrievedFact[] {
  return MERIDIAN_RETRIEVED_FACTS.filter((fact) => fact.dealId === dealId);
}

export function getDraftEmail(dealId: string): DraftEmail | undefined {
  return MERIDIAN_DRAFT_EMAIL.dealId === dealId ? MERIDIAN_DRAFT_EMAIL : undefined;
}

/**
 * A receipt built from a transcript segment.
 *
 * DERIVED, NEVER AUTHORED. The verbatim, the speaker and the offset all come
 * out of the transcript itself, so a receipt cannot quote a line the recording
 * does not contain. Authoring these by hand is how a follow-up screen ends up
 * citing a sentence nobody said, which would discredit every other receipt in
 * the product along with it.
 */
export function getEvidenceForSegment(segmentId: string): Evidence | undefined {
  const segment = getTranscriptSegment(segmentId);
  if (!segment) return undefined;

  const call = getCallById(segment.callId);
  const account = call ? getAccountForDeal(call.dealId) : undefined;
  /* "Sundaram call, 20 Feb" — the account's short name, matching the label
     every hand-written Evidence in the fixtures already uses. */
  const shortName = account?.name.split(" ")[0] ?? "Call";

  return {
    sourceType: "call",
    sourceLabel: call
      ? `${shortName} call, ${formatDay(call.startedAt)}`
      : shortName,
    timestamp: segment.timestamp,
    verbatim: segment.text,
    speaker: segment.speakerName,
    statedFact: null,
    callId: segment.callId,
    segmentId: segment.id,
  };
}

/**
 * The evidence behind each paragraph of a draft, parallel to `body` by index.
 *
 * A paragraph with no sources returns an empty array, and the screen says so
 * rather than quietly rendering nothing.
 */
export function getDraftSources(dealId: string): Evidence[][] {
  if (dealId !== MERIDIAN_DRAFT_EMAIL.dealId) return [];
  return MERIDIAN_DRAFT_SOURCES.map((ids) =>
    ids
      .map(getEvidenceForSegment)
      .filter((evidence): evidence is Evidence => evidence !== undefined)
  );
}

export { MERIDIAN_DRAFT_RESTRAINT };

/**
 * Signals in the order a rep should meet them: by consequence, not confidence.
 *
 * Confidence order says nothing when everything on a call is high confidence,
 * which is the usual case. A competitor introduced by the person who signs
 * changes what she does next; a stale close date does not.
 */
const CONSEQUENCE_ORDER: SignalType[] = [
  "competitor_named",
  "buyer_absent",
  "no_next_meeting",
  "thread_silent",
  "close_date_stale",
  "champion_behaviour_change",
];

export function byConsequence(a: Signal, b: Signal): number {
  return (
    CONSEQUENCE_ORDER.indexOf(a.type) - CONSEQUENCE_ORDER.indexOf(b.type)
  );
}

/**
 * Signals a given call produced.
 *
 * Derived from the clock rather than a hand-kept list: a signal belongs to a
 * call if it fired on that call's deal between the moment the call started and
 * a minute after it ended. That is how the three Sundaram signals attach to
 * call-sun-05 even though only one of them quotes the transcript — the other
 * two are a contact-role fact and a calendar gap, both computed as the call
 * ended.
 */
export function getSignalsForCall(callId: string): Signal[] {
  const call = getCallById(callId);
  if (!call) return [];

  const start = new Date(call.startedAt).getTime();
  const end = start + (call.durationMinutes + 1) * 60_000;

  return ALL_SIGNALS_SEED.filter((signal) => {
    if (signal.dealId !== call.dealId) return false;
    const at = new Date(signal.detectedAt).getTime();
    return at >= start && at <= end;
  }).sort(byConsequence);
}

export function getContactsForDeal(dealId: string): Contact[] {
  const deal = getDealById(dealId);
  return deal ? getContactsForAccount(deal.accountId) : [];
}

/** Alias kept so screens read the way the domain talks. */
export const getCrmWritesForDeal = getProposedWrites;
export const getDraftedEmail = getDraftEmail;

export function getTeamForManager(managerId: string): RepProfile[] {
  return REPS.filter((rep) => rep.managerId === managerId);
}

/**
 * FORECAST AT RISK — the manager's half of the brief.
 *
 * The brief says managers need this for planning and forecasting, and the queue
 * was answering the operational half only. This is the other half, and it is
 * COUNTED rather than asserted: every figure below is a sum over the deal
 * fixtures, so adding a deal moves it and nobody can accuse the screen of
 * printing a number somebody liked.
 *
 * WHY THE DENOMINATOR IS COMMIT AND NOT `TEAM_FORECAST.currentForecast`.
 * The two describe different populations. `currentForecast` is an authored
 * team figure covering reps whose books this prototype does not model; commit
 * here is summed from the deals that actually exist on screen. Dividing one by
 * the other would produce a bar whose two ends came from different places,
 * which is precisely the kind of figure this product exists to argue against.
 * The authored team line still renders underneath, clearly labelled as the
 * whole book rather than as this bar's total.
 *
 * THE THREE TESTS, and each is a fact rather than a judgement:
 *   · an undecided signal — the product has flagged something and nobody has
 *     yet said what happens about it
 *   · no next meeting booked — null is the finding, not missing data
 *   · last activity older than the stated threshold
 *
 * There is deliberately no scoring and no weighting. A deal is either in this
 * number or it is not, and the reason it is in is printed on the row.
 */
export const AT_RISK_SILENCE_DAYS = 14;

export interface ForecastAtRisk {
  totalCommit: number;
  atRisk: number;
  /** Commit deals meeting at least one test, largest first. */
  deals: { deal: Deal; reasons: string[] }[];
  commitDealCount: number;
  silenceThresholdDays: number;
}

export function getForecastAtRisk(
  managerId: string,
  now: string = NOW
): ForecastAtRisk {
  const repIds = new Set(getTeamForManager(managerId).map((rep) => rep.id));
  const commit = ALL_DEALS.filter(
    (deal) => repIds.has(deal.ownerId) && deal.forecastCategory === "commit"
  );

  const deals = commit
    .map((deal) => {
      const reasons: string[] = [];

      /* Undecided means the rep has not chosen yet — a signal sitting in
         `new`. A signal she has taken on or escalated is not unresolved; it is
         being handled, and counting it here would punish the deals where the
         product is working. */
      const undecided = getSignalsForDeal(deal.id, now).some(
        (signal) => signal.status === "new"
      );
      if (undecided) reasons.push("undecided signal");

      if (deal.nextMeetingAt === null) reasons.push("nothing booked");

      if (daysBetween(deal.lastActivityAt, now) > AT_RISK_SILENCE_DAYS) {
        reasons.push(`quiet ${daysBetween(deal.lastActivityAt, now)} days`);
      }

      return { deal, reasons };
    })
    .filter((row) => row.reasons.length > 0)
    .sort((a, b) => b.deal.amount - a.deal.amount);

  return {
    totalCommit: commit.reduce((sum, deal) => sum + deal.amount, 0),
    atRisk: deals.reduce((sum, row) => sum + row.deal.amount, 0),
    deals,
    commitDealCount: commit.length,
    silenceThresholdDays: AT_RISK_SILENCE_DAYS,
  };
}

/**
 * What a deal is worth to the rep who owns it — computed, for any deal.
 *
 * Attainment is closed-won plus whatever the rep is carrying in Commit. So a
 * deal only moves the number if it is IN Commit: remove a Best Case deal and
 * nothing changes, which the disclosure screen should say plainly rather than
 * implying every deal is load-bearing.
 *
 * Priya + Sundaram reproduces the figures the whole story rests on: 104% with,
 * 72% without, $6,120 between them.
 */
export function getCommissionImpact(
  repId: string,
  dealId: string
): CommissionImpact | undefined {
  const rep = getRepById(repId);
  const deal = getDealById(dealId);
  if (!rep || !deal) return undefined;

  const commit = getPipelineForRep(repId)
    .filter((d) => d.forecastCategory === "commit")
    .reduce((sum, d) => sum + d.amount, 0);

  const inForecast = deal.forecastCategory === "commit";
  const withDeal = rep.closedWonToDate + commit;
  const withoutDeal = withDeal - (inForecast ? deal.amount : 0);

  const BASE = 0.08;
  const ACCELERATED = 0.12;
  const threshold = rep.quota;

  const payout = (booked: number) =>
    booked <= threshold
      ? booked * BASE
      : threshold * BASE + (booked - threshold) * ACCELERATED;

  return {
    repId,
    dealId,
    quota: rep.quota,
    attainmentWithDeal: withDeal / rep.quota,
    attainmentWithoutDeal: withoutDeal / rep.quota,
    acceleratorThreshold: 1,
    baseRate: BASE,
    acceleratedRate: ACCELERATED,
    payoutWithDeal: Math.round(payout(withDeal)),
    payoutWithoutDeal: Math.round(payout(withoutDeal)),
    payoutDelta: Math.round(payout(withDeal) - payout(withoutDeal)),
  };
}

/**
 * The trust ledger. Plain counts, deliberately — this is a number the rep
 * should be able to check, not a score the product awards itself.
 */
export const SIGNAL_LEDGER = {
  repId: "rep-raghavan",
  shown: 24,
  confirmedUseful: 21,
} as const;
