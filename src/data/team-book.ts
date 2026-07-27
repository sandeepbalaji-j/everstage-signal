/**
 * The rest of Rohit's team — twelve more flagged deals.
 *
 * WHY THIS EXISTS
 *
 * The manager queue held four items and looked fine. Four expanded cards works;
 * forty does not, and a manager with eight reps and roughly a hundred and sixty
 * open deals will absolutely have more than four flagged in a bad week. Without
 * the volume there was nothing to prove the cap against, and a cap you cannot
 * see working is a claim.
 *
 * These are deliberately ORDINARY, and the fixture makes that TRUE rather than
 * asserting it: every one of them has a booked next meeting and a close date far
 * enough out that its time-to-act sits below the four narrative deals. The
 * overflow heading says "none urgent this week", and a list labelled that way
 * containing the most urgent deal on the screen would be the kind of thing a
 * reviewer catches in four seconds.
 *
 * Contact rosters are not modelled for these accounts, for the same reason as
 * `week.ts`: inventing a hundred names to pad a count is the placeholder data
 * this project refuses everywhere else. Nothing in the overflow list needs them.
 */

import type { Deal, Signal, QueueItem } from "./types";

/* -------------------------------------------------------------------------- */
/* Deals                                                                       */
/* -------------------------------------------------------------------------- */

const base = {
  probability: 40,
  competitor: "",
  createdAt: "2026-01-05T09:00:00+00:00",
  activityCount: 9,
} as const;

export const TEAM_BOOK_DEALS: Deal[] = [
  {
    ...base,
    id: "deal-prabhat-salas",
    accountId: "acc-brightpath",
    ownerId: "rep-qureshi",
    name: "Prabhat Retail — Observe",
    amount: 36_00_000,
    stage: "proposal",
    forecastCategory: "best_case",
    dealType: "new_business",
    closeDate: "2026-03-20",
    nextStep: "Pricing review with their ops director",
    lastActivityAt: "2026-02-18T11:00:00+00:00",
    nextMeetingAt: "2026-03-02T00:00:00+00:00",
  },
  {
    ...base,
    id: "deal-malabar-bergstrom",
    accountId: "acc-pellham",
    ownerId: "rep-malhotra",
    name: "Malabar Foods — Observe",
    amount: 33_00_000,
    stage: "proposal",
    forecastCategory: "best_case",
    dealType: "renewal",
    closeDate: "2026-04-03",
    nextStep: "Renewal terms with procurement",
    lastActivityAt: "2026-02-17T14:30:00+00:00",
    nextMeetingAt: "2026-03-10T00:00:00+00:00",
  },
  {
    ...base,
    id: "deal-prakash-lindqvist",
    accountId: "acc-lumen",
    ownerId: "rep-chawla",
    name: "Prakash Analytics — Observe",
    amount: 29_00_000,
    stage: "pilot",
    forecastCategory: "pipeline",
    dealType: "new_business",
    closeDate: "2026-03-27",
    nextStep: "Pilot readout",
    lastActivityAt: "2026-02-16T10:00:00+00:00",
    nextMeetingAt: "2026-03-04T00:00:00+00:00",
  },
  {
    ...base,
    id: "deal-dhruva-ferreira",
    accountId: "acc-duncastle",
    ownerId: "rep-nair",
    name: "Dhruva Legal — Observe",
    amount: 41_00_000,
    stage: "negotiation",
    forecastCategory: "commit",
    dealType: "new_business",
    closeDate: "2026-03-13",
    nextStep: "Signature routing",
    lastActivityAt: "2026-02-19T09:00:00+00:00",
    nextMeetingAt: "2026-03-02T00:00:00+00:00",
  },
  {
    ...base,
    id: "deal-tarang-salas",
    accountId: "acc-fernbrook",
    ownerId: "rep-qureshi",
    name: "Tarang Media — Observe",
    amount: 27_00_000,
    stage: "discovery",
    forecastCategory: "pipeline",
    dealType: "new_business",
    closeDate: "2026-03-31",
    nextStep: "Second discovery call",
    lastActivityAt: "2026-02-13T15:00:00+00:00",
    nextMeetingAt: "2026-03-09T00:00:00+00:00",
  },
  {
    ...base,
    id: "deal-setu-otieno",
    accountId: "acc-harrowgate",
    ownerId: "rep-krishnan",
    name: "Setu Insurance — Observe",
    amount: 58_00_000,
    stage: "proposal",
    forecastCategory: "best_case",
    dealType: "expansion",
    closeDate: "2026-03-20",
    nextStep: "Expansion scoping with their claims lead",
    lastActivityAt: "2026-02-18T16:00:00+00:00",
    nextMeetingAt: "2026-02-27T00:00:00+00:00",
  },
  {
    ...base,
    id: "deal-sagar-chen",
    accountId: "acc-coastal",
    ownerId: "rep-pillai",
    name: "Sagar Freight — Observe",
    amount: 44_00_000,
    stage: "pilot",
    forecastCategory: "best_case",
    dealType: "new_business",
    closeDate: "2026-03-13",
    nextStep: "Depot rollout plan",
    lastActivityAt: "2026-02-17T11:30:00+00:00",
    nextMeetingAt: "2026-03-03T00:00:00+00:00",
  },
  {
    ...base,
    id: "deal-vasant-bello",
    accountId: "acc-ashcombe",
    ownerId: "rep-bose",
    name: "Vasant Chemicals — Observe",
    amount: 39_00_000,
    stage: "proposal",
    forecastCategory: "best_case",
    dealType: "new_business",
    closeDate: "2026-04-03",
    nextStep: "Validation evidence pack",
    lastActivityAt: "2026-02-14T10:00:00+00:00",
    nextMeetingAt: "2026-03-06T00:00:00+00:00",
  },
  {
    ...base,
    id: "deal-annapurna-bergstrom",
    accountId: "acc-vantage",
    ownerId: "rep-malhotra",
    name: "Annapurna Foods — Observe",
    amount: 31_00_000,
    stage: "negotiation",
    forecastCategory: "commit",
    dealType: "renewal",
    closeDate: "2026-03-31",
    nextStep: "Renewal signature",
    lastActivityAt: "2026-02-19T13:00:00+00:00",
    nextMeetingAt: "2026-03-06T00:00:00+00:00",
  },
  {
    ...base,
    id: "deal-ojas-lindqvist",
    accountId: "acc-tessellate",
    ownerId: "rep-chawla",
    name: "Ojas Software — Observe",
    amount: 24_00_000,
    stage: "qualification",
    forecastCategory: "pipeline",
    dealType: "new_business",
    closeDate: "2026-03-31",
    nextStep: "Technical qualification",
    lastActivityAt: "2026-02-16T09:30:00+00:00",
    nextMeetingAt: "2026-03-11T00:00:00+00:00",
  },
  {
    ...base,
    id: "deal-sanjeevani-ferreira",
    accountId: "acc-cobalt",
    ownerId: "rep-nair",
    name: "Sanjeevani Health — Observe",
    amount: 47_00_000,
    stage: "proposal",
    forecastCategory: "best_case",
    dealType: "renewal",
    closeDate: "2026-03-20",
    nextStep: "Renewal pricing",
    lastActivityAt: "2026-02-18T14:00:00+00:00",
    nextMeetingAt: "2026-03-05T00:00:00+00:00",
  },
  {
    ...base,
    id: "deal-konkan-salas",
    accountId: "acc-kirkwall",
    ownerId: "rep-qureshi",
    name: "Konkan Shipping — Observe",
    amount: 52_00_000,
    stage: "negotiation",
    forecastCategory: "commit",
    dealType: "new_business",
    closeDate: "2026-03-13",
    nextStep: "Legal review",
    lastActivityAt: "2026-02-19T16:30:00+00:00",
    nextMeetingAt: "2026-02-26T00:00:00+00:00",
  },
];

/* -------------------------------------------------------------------------- */
/* Signals — one each, in a spread of disclosure states                        */
/* -------------------------------------------------------------------------- */

type Seed = {
  id: string;
  dealId: string;
  type: Signal["type"];
  detectedAt: string;
  window: number;
  fact: string;
  why: string;
  action: string;
  state: "rep_handling" | "escalated" | "dismissed";
  repId: string;
  chosenAt: string;
  escalatesOn?: string;
  note?: string;
};

const SEEDS: Seed[] = [
  {
    id: "sig-tb-01", dealId: "deal-prabhat-salas", type: "no_next_meeting",
    detectedAt: "2026-02-18T11:40:00+00:00", window: 168,
    fact: "Nothing booked between the proposal going out and the close date.",
    why: "A proposal is out and the next thing in the diary is three weeks after they said they would decide.",
    action: "Get the pricing review moved forward.",
    state: "rep_handling", repId: "rep-qureshi",
    chosenAt: "2026-02-18T12:00:00+00:00", escalatesOn: "2026-02-25T11:40:00+00:00",
  },
  {
    id: "sig-tb-02", dealId: "deal-malabar-bergstrom", type: "buyer_absent",
    detectedAt: "2026-02-17T15:10:00+00:00", window: 120,
    fact: "Procurement has not attended either of the last two calls.",
    why: "This is a renewal going through procurement and procurement has not been in the room.",
    action: "Ask Ritu who is actually signing this.",
    state: "escalated", repId: "rep-malhotra",
    chosenAt: "2026-02-21T09:00:00+00:00",
  },
  {
    id: "sig-tb-03", dealId: "deal-prakash-lindqvist", type: "thread_silent",
    detectedAt: "2026-02-16T10:30:00+00:00", window: 120,
    fact: "No inbound from anyone at Prakash since 6 February.",
    why: "Ten days of silence during a pilot, which is the window where a pilot quietly stops.",
    action: "One call to their data lead.",
    state: "dismissed", repId: "rep-chawla",
    chosenAt: "2026-02-17T08:30:00+00:00",
    note: "Their whole team is at a conference until the 23rd. Picking it up after.",
  },
  {
    id: "sig-tb-04", dealId: "deal-dhruva-ferreira", type: "no_next_meeting",
    detectedAt: "2026-02-19T09:30:00+00:00", window: 168,
    fact: "Nothing booked, and the close date is in eleven days.",
    why: "A Commit deal closing in eleven days with nothing in the diary.",
    action: "Ask Aditya what signature routing actually depends on.",
    state: "rep_handling", repId: "rep-nair",
    chosenAt: "2026-02-19T10:00:00+00:00", escalatesOn: "2026-02-26T09:30:00+00:00",
  },
  {
    id: "sig-tb-05", dealId: "deal-tarang-salas", type: "thread_silent",
    detectedAt: "2026-02-20T08:00:00+00:00", window: 120,
    fact: "No inbound from anyone at Tarang since 9 February.",
    why: "Eleven days of silence on a deal that has not had a second call yet.",
    action: "Worth one more attempt, then park it.",
    state: "rep_handling", repId: "rep-qureshi",
    chosenAt: "2026-02-20T09:00:00+00:00", escalatesOn: "2026-02-25T08:00:00+00:00",
  },
  {
    id: "sig-tb-06", dealId: "deal-setu-otieno", type: "close_date_stale",
    detectedAt: "2026-02-18T16:30:00+00:00", window: 168,
    fact: "Close Date has read 20 March since 12 January. Stage changed once.",
    why: "The close date has not moved in five weeks while the deal has.",
    action: "Ask Meera which date she would defend.",
    state: "rep_handling", repId: "rep-krishnan",
    chosenAt: "2026-02-18T17:00:00+00:00", escalatesOn: "2026-02-25T16:30:00+00:00",
  },
  {
    id: "sig-tb-07", dealId: "deal-sagar-chen", type: "champion_behaviour_change",
    detectedAt: "2026-02-17T12:00:00+00:00", window: 120,
    fact: "Their champion has started routing questions through a colleague.",
    why: "The person who has driven this for two months has handed it to someone we have not met.",
    action: "Get the new contact on the next call.",
    state: "escalated", repId: "rep-pillai",
    chosenAt: "2026-02-20T11:00:00+00:00",
  },
  {
    id: "sig-tb-08", dealId: "deal-vasant-bello", type: "thread_silent",
    detectedAt: "2026-02-19T08:00:00+00:00", window: 120,
    fact: "No inbound from anyone at Vasant since 4 February.",
    why: "Fifteen days of silence with a proposal out.",
    action: "Call, do not email.",
    state: "rep_handling", repId: "rep-bose",
    chosenAt: "2026-02-19T09:00:00+00:00", escalatesOn: "2026-02-24T08:00:00+00:00",
  },
  {
    id: "sig-tb-09", dealId: "deal-annapurna-bergstrom", type: "close_date_stale",
    detectedAt: "2026-02-19T13:30:00+00:00", window: 168,
    fact: "Close Date has read 31 March since 2 January.",
    why: "A renewal that has sat on the same date for seven weeks.",
    action: "Confirm the renewal date against their contract end.",
    state: "dismissed", repId: "rep-malhotra",
    chosenAt: "2026-02-20T08:00:00+00:00",
    note: "Their contract ends 31 March. The date is right, it just has not needed to move.",
  },
  {
    id: "sig-tb-10", dealId: "deal-ojas-lindqvist", type: "no_next_meeting",
    detectedAt: "2026-02-16T10:00:00+00:00", window: 168,
    fact: "Nothing booked since the qualification call.",
    why: "A qualification call with no second meeting is a deal that has not started.",
    action: "Book the technical session or close it out.",
    state: "rep_handling", repId: "rep-chawla",
    chosenAt: "2026-02-16T11:00:00+00:00", escalatesOn: "2026-02-23T10:00:00+00:00",
  },
  {
    id: "sig-tb-11", dealId: "deal-sanjeevani-ferreira", type: "buyer_absent",
    detectedAt: "2026-02-18T14:30:00+00:00", window: 120,
    fact: "The economic buyer has attended one of four calls.",
    why: "A renewal where the person who signs has been in the room once.",
    action: "Get them on the pricing call.",
    state: "rep_handling", repId: "rep-nair",
    chosenAt: "2026-02-18T15:00:00+00:00", escalatesOn: "2026-02-23T14:30:00+00:00",
  },
  {
    id: "sig-tb-12", dealId: "deal-konkan-salas", type: "close_date_stale",
    detectedAt: "2026-02-19T17:00:00+00:00", window: 168,
    fact: "Close Date has read 10 March since 20 January. Stage changed twice.",
    why: "The stage has moved twice under a close date that has not moved at all.",
    action: "Ask Farhan which of the two is wrong.",
    state: "rep_handling", repId: "rep-qureshi",
    chosenAt: "2026-02-19T17:30:00+00:00", escalatesOn: "2026-02-26T17:00:00+00:00",
  },
];

const title = (word: string) => word[0]!.toUpperCase() + word.slice(1);

/** "19 Feb", without importing the display layer into a fixture. */
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const stamp = (iso: string) => {
  const d = new Date(iso);
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
};

export const TEAM_BOOK_SIGNALS: Signal[] = SEEDS.map((s) => ({
  id: s.id,
  dealId: s.dealId,
  type: s.type,
  detectedAt: s.detectedAt,
  evidence: {
    sourceType: s.type === "thread_silent" ? "email" : s.type === "close_date_stale" ? "crm" : "calendar",
    sourceLabel: `${title(s.dealId.split("-")[1]!)} record`,
    timestamp: stamp(s.detectedAt),
    verbatim: null,
    speaker: null,
    statedFact: s.fact,
  },
  whyItMatters: s.why,
  suggestedAction: s.action,
  confidence: "high",
  escalationWindowHours: s.window,
  status: s.state,
  disclosure: {
    choice: s.state,
    chosenAt: s.chosenAt,
    chosenById: s.repId,
    escalatesOn: s.escalatesOn ?? null,
    forecastHeldUntil: null,
    openedByManagerAt: null,
    /* Deliberately name-free. The rep's name is looked up at render time — a
       stored string carrying an id was rendering "rep-nair is working
       this." on the manager queue. */
    managerSees:
      s.state === "rep_handling"
        ? "Working this."
        : s.state === "escalated"
          ? "Asked you in."
          : "Dismissed.",
    dismissalReason: s.state === "dismissed" ? "already_knew" : null,
    dismissalNote: s.note ?? null,
  },
}));

/* -------------------------------------------------------------------------- */
/* Queue items                                                                 */
/* -------------------------------------------------------------------------- */

export const TEAM_BOOK_QUEUE: QueueItem[] = SEEDS.map((s) => ({
  dealId: s.dealId,
  signalId: s.id,
  whatHappened: s.why,
  recommendedIntervention: s.action,
  actions: ["Book time", "Draft a note", "Not now"],
}));
