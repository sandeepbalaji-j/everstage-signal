/**
 * Priya's week — the seven days before NOW.
 *
 * WHY THIS FILE EXISTS
 *
 * The brief opens by saying reps spend their day logging notes, updating
 * records and writing follow-ups, and that it feels like reporting up rather
 * than doing the job. The prototype answered that on one screen, for one deal,
 * fourth in the flow. It never showed her what the product did across her whole
 * book — and a rep who only ever sees one drafted email has no reason to
 * believe the documentation burden is gone.
 *
 * So: twenty-three calls, every one of them written up without her. These are
 * the other twenty-one. The Sundaram, Arka and Kaveri records live in their
 * own files and are untouched.
 *
 * EVERY FIGURE ON THE PIPELINE IS COUNTED FROM THIS FILE. Nothing in the weekly
 * summary is stored — see `getWeeklyWorkSummary`. If a record is added or
 * removed here the headline changes with it, which is the only way a claim
 * about volume stays true.
 *
 * A note on attendees. Only Sundaram, Arka and Kaveri have modelled contact
 * rosters, so these calls carry `rep-raghavan` alone rather than inventing
 * sixteen accounts' worth of named people to pad a count. The summary counts
 * calls and writeups; neither needs the roster, and a fabricated roster would be
 * the kind of placeholder data this project refuses everywhere else.
 */

import type { CallRecord, DraftEmail } from "./types";

const REP = "rep-raghavan";

/**
 * Twenty-one calls, Monday 16 February to Friday 20 February.
 *
 * `loggedNote` is what Priya typed. It is null on most of them, which is the
 * honest number for a working week — and `recordWrittenAt` is set on every
 * one, which is the point.
 */
export const WEEK_CALLS: CallRecord[] = [
  /* ---------------------------------------------------------- Monday 16 Feb */
  {
    id: "call-wk-01",
    dealId: "deal-ayush",
    title: "Validation protocol walkthrough",
    startedAt: "2026-02-16T09:30:00+00:00",
    durationMinutes: 46,
    attendeeIds: [REP],
    loggedNote: "Protocol review. They want the audit trail spec in writing.",
    recordWrittenAt: "2026-02-16T10:18:00+00:00",
    recordSummary: "Next step, competitor field and two open questions logged.",
  },
  {
    id: "call-wk-02",
    dealId: "deal-sanjeevani",
    title: "Renewal scoping",
    startedAt: "2026-02-16T11:00:00+00:00",
    durationMinutes: 28,
    attendeeIds: [REP],
    loggedNote: null,
    recordWrittenAt: "2026-02-16T11:30:00+00:00",
    recordSummary: "Renewal scope and contract dates logged.",
  },
  {
    id: "call-wk-03",
    dealId: "deal-prakash",
    title: "Intro — analytics team",
    startedAt: "2026-02-16T14:00:00+00:00",
    durationMinutes: 22,
    attendeeIds: [REP],
    loggedNote: null,
    recordWrittenAt: "2026-02-16T14:24:00+00:00",
    recordSummary: "Account contacts and their stack logged.",
  },
  {
    id: "call-wk-04",
    dealId: "deal-sagar",
    title: "Pilot check-in, week three",
    startedAt: "2026-02-16T16:00:00+00:00",
    durationMinutes: 31,
    attendeeIds: [REP],
    loggedNote: "Pilot going fine. Two more depots on next week.",
    recordWrittenAt: "2026-02-16T16:33:00+00:00",
    recordSummary: "Pilot progress and the two depots queued logged.",
  },

  /* --------------------------------------------------------- Tuesday 17 Feb */
  {
    id: "call-wk-05",
    dealId: "deal-kaveri",
    title: "Commercial terms",
    startedAt: "2026-02-17T09:00:00+00:00",
    durationMinutes: 52,
    attendeeIds: [REP],
    loggedNote: null,
    recordWrittenAt: "2026-02-17T09:54:00+00:00",
    recordSummary: "Commercial terms and the two open points logged.",
  },
  {
    id: "call-wk-06",
    dealId: "deal-ojas",
    title: "Discovery",
    startedAt: "2026-02-17T11:30:00+00:00",
    durationMinutes: 34,
    attendeeIds: [REP],
    loggedNote: null,
    recordWrittenAt: "2026-02-17T12:06:00+00:00",
    recordSummary: "Qualification notes and their current tooling logged.",
  },
  {
    id: "call-wk-07",
    dealId: "deal-narmada",
    title: "Expansion scoping — second region",
    startedAt: "2026-02-17T13:30:00+00:00",
    durationMinutes: 39,
    attendeeIds: [REP],
    loggedNote: "Second region confirmed for Q2. Needs procurement sign-off.",
    recordWrittenAt: "2026-02-17T14:11:00+00:00",
    recordSummary: "Expansion scope, region and procurement path logged.",
  },
  {
    id: "call-wk-08",
    dealId: "deal-malabar",
    title: "First call",
    startedAt: "2026-02-17T15:00:00+00:00",
    durationMinutes: 26,
    attendeeIds: [REP],
    loggedNote: null,
    recordWrittenAt: "2026-02-17T15:28:00+00:00",
    recordSummary: "First-call notes and their evaluation timeline logged.",
  },
  {
    id: "call-wk-09",
    dealId: "deal-suryodaya",
    title: "Contract redlines",
    startedAt: "2026-02-17T16:30:00+00:00",
    durationMinutes: 44,
    attendeeIds: [REP],
    loggedNote: null,
    recordWrittenAt: "2026-02-17T17:16:00+00:00",
    recordSummary: "Redline positions logged against the contract record.",
  },

  /* ------------------------------------------------------- Wednesday 18 Feb */
  {
    id: "call-wk-10",
    dealId: "deal-setu",
    title: "Claims workflow deep-dive",
    startedAt: "2026-02-18T09:30:00+00:00",
    durationMinutes: 58,
    attendeeIds: [REP],
    loggedNote: null,
    recordWrittenAt: "2026-02-18T10:30:00+00:00",
    recordSummary: "Claims workflow map and integration points logged.",
  },
  {
    id: "call-wk-11",
    dealId: "deal-prabhat",
    title: "Discovery — store ops",
    startedAt: "2026-02-18T11:00:00+00:00",
    durationMinutes: 30,
    attendeeIds: [REP],
    loggedNote: null,
    recordWrittenAt: "2026-02-18T11:32:00+00:00",
    recordSummary: "Store-ops requirements and pilot shape logged.",
  },
  {
    id: "call-wk-12",
    dealId: "deal-vasant",
    title: "Pilot review — batch reporting",
    startedAt: "2026-02-18T13:00:00+00:00",
    durationMinutes: 37,
    attendeeIds: [REP],
    loggedNote: "They still owe us the sample extract. Chased twice.",
    recordWrittenAt: "2026-02-18T13:39:00+00:00",
    recordSummary: "Outstanding sample extract logged as a blocker.",
  },
  {
    id: "call-wk-13",
    dealId: "deal-dhruva",
    title: "Intro — practice leads",
    startedAt: "2026-02-18T17:00:00+00:00",
    durationMinutes: 21,
    attendeeIds: [REP],
    loggedNote: null,
    recordWrittenAt: "2026-02-18T17:23:00+00:00",
    recordSummary: "Practice leads added as contacts; intro notes logged.",
  },

  /* -------------------------------------------------------- Thursday 19 Feb */
  {
    id: "call-wk-14",
    dealId: "deal-annapurna",
    title: "Renewal — usage review",
    startedAt: "2026-02-19T09:00:00+00:00",
    durationMinutes: 33,
    attendeeIds: [REP],
    loggedNote: null,
    recordWrittenAt: "2026-02-19T09:35:00+00:00",
    recordSummary: "Usage against contracted tier logged.",
  },
  {
    id: "call-wk-15",
    dealId: "deal-lohit",
    title: "Plant 2 rollout planning",
    startedAt: "2026-02-19T10:30:00+00:00",
    durationMinutes: 41,
    attendeeIds: [REP],
    loggedNote: null,
    recordWrittenAt: "2026-02-19T11:13:00+00:00",
    recordSummary: "Rollout plan and the migration blackout logged.",
  },
  {
    id: "call-wk-16",
    dealId: "deal-tarang",
    title: "Discovery — ad ops",
    startedAt: "2026-02-19T13:00:00+00:00",
    durationMinutes: 25,
    attendeeIds: [REP],
    loggedNote: null,
    recordWrittenAt: "2026-02-19T13:27:00+00:00",
    recordSummary: "Ad-ops requirements and their reporting stack logged.",
  },
  {
    id: "call-wk-17",
    dealId: "deal-konkan",
    title: "Legal review — data processing addendum",
    startedAt: "2026-02-19T15:30:00+00:00",
    durationMinutes: 48,
    attendeeIds: [REP],
    loggedNote: "DPDP addendum with their legal team. No date back from them yet.",
    recordWrittenAt: "2026-02-19T16:20:00+00:00",
    recordSummary: "DPA status logged; legal named as the blocker.",
  },

  /* ---------------------------------------------------------- Friday 20 Feb */
  {
    id: "call-wk-18",
    dealId: "deal-ayush",
    title: "Audit trail spec — follow-up",
    startedAt: "2026-02-20T09:00:00+00:00",
    durationMinutes: 27,
    attendeeIds: [REP],
    loggedNote: null,
    recordWrittenAt: "2026-02-20T09:29:00+00:00",
    recordSummary: "Audit trail spec commitment logged.",
  },
  {
    id: "call-wk-19",
    dealId: "deal-sanjeevani",
    title: "Renewal — pricing",
    startedAt: "2026-02-20T10:30:00+00:00",
    durationMinutes: 24,
    attendeeIds: [REP],
    loggedNote: null,
    recordWrittenAt: "2026-02-20T10:56:00+00:00",
    recordSummary: "Renewal pricing options logged.",
  },
  {
    id: "call-wk-20",
    dealId: "deal-sagar",
    title: "Depot four onboarding",
    startedAt: "2026-02-20T15:00:00+00:00",
    durationMinutes: 29,
    attendeeIds: [REP],
    loggedNote: null,
    recordWrittenAt: "2026-02-20T15:31:00+00:00",
    recordSummary: "Depot four onboarding steps logged.",
  },
  {
    id: "call-wk-21",
    dealId: "deal-ojas",
    title: "Technical qualification",
    startedAt: "2026-02-20T16:30:00+00:00",
    durationMinutes: 36,
    attendeeIds: [REP],
    loggedNote: null,
    recordWrittenAt: "2026-02-20T17:08:00+00:00",
    recordSummary: "Technical qualification answers logged.",
  },
];

/**
 * Sixteen drafted follow-ups. With the Sundaram draft that is seventeen, of
 * which eleven have been sent — a ratio that says something true: the product
 * writes them, and the rep still decides which ones go.
 *
 * Bodies are one paragraph here rather than four. The Sundaram draft is shown
 * in full on the deal view because that screen is about reading it; these are
 * counted and listed, and inventing sixteen four-paragraph emails nobody opens
 * would be padding.
 */
export const WEEK_DRAFTS: DraftEmail[] = [
  {
    id: "draft-wk-01",
    dealId: "deal-ayush",
    toName: "Ayush Biosciences",
    subject: "Audit trail spec, as promised",
    body: ["The audit trail spec you asked for, plus the retention defaults."],
    signOff: "Priya",
    draftedAt: "2026-02-16T10:20:00+00:00",
    sentAt: "2026-02-16T10:41:00+00:00",
    editedByRep: true,
  },
  {
    id: "draft-wk-02",
    dealId: "deal-sagar",
    toName: "Sagar Freight",
    subject: "Depots three and four — next steps",
    body: ["Confirming the two depots going on next week and what we need."],
    signOff: "Priya",
    draftedAt: "2026-02-16T16:35:00+00:00",
    sentAt: "2026-02-16T17:02:00+00:00",
  },
  {
    id: "draft-wk-03",
    dealId: "deal-kaveri",
    toName: "Kaveri Financial",
    subject: "Commercial terms — summary",
    body: ["The terms as discussed, with the two open points flagged."],
    signOff: "Priya",
    draftedAt: "2026-02-17T09:56:00+00:00",
    sentAt: "2026-02-17T11:20:00+00:00",
    editedByRep: true,
  },
  {
    id: "draft-wk-04",
    dealId: "deal-narmada",
    toName: "Narmada Utilities",
    subject: "Second region — what procurement will need",
    body: ["A list of what their procurement team will ask us for, up front."],
    signOff: "Priya",
    draftedAt: "2026-02-17T14:13:00+00:00",
    sentAt: "2026-02-17T14:50:00+00:00",
  },
  {
    id: "draft-wk-05",
    dealId: "deal-suryodaya",
    toName: "Suryodaya Energy",
    subject: "Redlines — our position on three of them",
    body: ["Our position on the three redlines, and the two we can move on."],
    signOff: "Priya",
    draftedAt: "2026-02-17T17:18:00+00:00",
    sentAt: null,
  },
  {
    id: "draft-wk-06",
    dealId: "deal-ojas",
    toName: "Ojas Software",
    subject: "Following up on today",
    body: ["A short recap and the two questions we did not get to."],
    signOff: "Priya",
    draftedAt: "2026-02-17T12:08:00+00:00",
    sentAt: null,
  },
  {
    id: "draft-wk-07",
    dealId: "deal-setu",
    toName: "Setu Insurance",
    subject: "Claims workflow — where we fit",
    body: ["Where we sit in the claims workflow, mapped to what you showed us."],
    signOff: "Priya",
    draftedAt: "2026-02-18T10:32:00+00:00",
    sentAt: "2026-02-18T12:15:00+00:00",
  },
  {
    id: "draft-wk-08",
    dealId: "deal-vasant",
    toName: "Vasant Chemicals",
    subject: "The sample extract — third ask",
    body: ["Asking once more for the sample extract, with what it unblocks."],
    signOff: "Priya",
    draftedAt: "2026-02-18T13:41:00+00:00",
    sentAt: "2026-02-18T14:04:00+00:00",
    editedByRep: true,
  },
  {
    id: "draft-wk-09",
    dealId: "deal-prabhat",
    toName: "Prabhat Retail",
    subject: "Store ops — recap",
    body: ["A recap of the store ops conversation and what we would pilot."],
    signOff: "Priya",
    draftedAt: "2026-02-18T11:34:00+00:00",
    sentAt: null,
  },
  {
    id: "draft-wk-10",
    dealId: "deal-dhruva",
    toName: "Dhruva Legal",
    subject: "Good to meet the practice leads",
    body: ["Thanks, plus the matter-management integration note I mentioned."],
    signOff: "Priya",
    draftedAt: "2026-02-18T17:25:00+00:00",
    sentAt: null,
  },
  {
    id: "draft-wk-11",
    dealId: "deal-annapurna",
    toName: "Annapurna Foods",
    subject: "Usage review — the numbers",
    body: ["Their usage against the contracted tier, and where it lands."],
    signOff: "Priya",
    draftedAt: "2026-02-19T09:37:00+00:00",
    sentAt: "2026-02-19T10:02:00+00:00",
  },
  {
    id: "draft-wk-12",
    dealId: "deal-lohit",
    toName: "Lohit Manufacturing",
    subject: "Plant 2 — the rollout plan",
    body: ["The rollout plan we agreed, with the migration blackout marked."],
    signOff: "Priya",
    draftedAt: "2026-02-19T11:15:00+00:00",
    sentAt: "2026-02-19T11:40:00+00:00",
  },
  {
    id: "draft-wk-13",
    dealId: "deal-konkan",
    toName: "Konkan Shipping",
    subject: "DPA — chasing a date",
    body: ["Asking their legal team for a date we can hold them to."],
    signOff: "Priya",
    draftedAt: "2026-02-19T16:22:00+00:00",
    sentAt: "2026-02-19T16:45:00+00:00",
    editedByRep: true,
  },
  {
    id: "draft-wk-14",
    dealId: "deal-tarang",
    toName: "Tarang Media",
    subject: "Ad ops — following up",
    body: ["A recap and a suggested next call with their ops lead."],
    signOff: "Priya",
    draftedAt: "2026-02-19T13:29:00+00:00",
    sentAt: null,
  },
  {
    id: "draft-wk-15",
    dealId: "deal-sanjeevani",
    toName: "Sanjeevani Health",
    subject: "Renewal pricing — the two options",
    body: ["The two renewal options, with what changes between them."],
    signOff: "Priya",
    draftedAt: "2026-02-20T10:58:00+00:00",
    sentAt: "2026-02-20T11:30:00+00:00",
  },
  {
    id: "draft-wk-16",
    dealId: "deal-prakash",
    toName: "Prakash Analytics",
    subject: "Good to meet you",
    body: ["Thanks for the time, and the one-pager on the ingestion model."],
    signOff: "Priya",
    draftedAt: "2026-02-16T14:26:00+00:00",
    sentAt: "2026-02-16T15:10:00+00:00",
  },
];
