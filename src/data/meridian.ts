import type {
  CRMFieldChange,
  DraftEmail,
  ProposedCRMWrite,
  RetrievedFact,
  CalendarEvent,
  CallRecord,
  EmailEvent,
  TranscriptSegment,
} from "./types";

/**
 * Sundaram Logistics, in full. Nine weeks.
 *
 * This is the whole evidentiary record the product reads from. Every signal in
 * signals.ts points at something in this file — if a claim has no source here,
 * the product must not make it.
 *
 * The shape of the story: six calls, warm the whole way, then one sentence at
 * 00:31:47 on 20 February that nobody registers, an economic buyer who has been
 * in the room once for eighteen minutes, a calendar that stops, and a CRM
 * record that was last touched on 14 February and still says Commit.
 */

export const MERIDIAN_CALLS: CallRecord[] = [
  {
    id: "call-sun-01",
    dealId: "deal-sundaram",
    title: "Discovery",
    startedAt: "2026-01-12T14:00:00+00:00",
    durationMinutes: 32,
    attendeeIds: ["rep-raghavan", "con-ravi"],
    loggedNote:
      "Good disco call. Ravi has pain around pipeline failures. Budget exists. Moving forward.",
    recordWrittenAt: "2026-01-12T14:34:00+00:00",
    recordSummary: null,
  },
  {
    id: "call-sun-02",
    dealId: "deal-sundaram",
    title: "Technical demo",
    startedAt: "2026-01-19T15:00:00+00:00",
    durationMinutes: 55,
    attendeeIds: ["rep-raghavan", "con-ravi", "con-karthik"],
    loggedNote: "Demo went well. Setting up POC.",
    recordWrittenAt: "2026-01-19T15:57:00+00:00",
    recordSummary: null,
  },
  {
    id: "call-sun-03",
    dealId: "deal-sundaram",
    title: "POC kickoff",
    startedAt: "2026-01-28T10:00:00+00:00",
    durationMinutes: 45,
    attendeeIds: ["rep-raghavan", "con-ravi", "con-karthik"],
    loggedNote: null,
    recordWrittenAt: "2026-01-28T10:47:00+00:00",
    recordSummary: null,
  },
  {
    id: "call-sun-04",
    dealId: "deal-sundaram",
    title: "Pilot review",
    startedAt: "2026-02-11T15:30:00+00:00",
    durationMinutes: 38,
    attendeeIds: ["rep-raghavan", "con-ravi"],
    loggedNote: "Pilot review went well. Ravi happy. Sending proposal.",
    recordWrittenAt: "2026-02-11T16:10:00+00:00",
    recordSummary: null,
  },
  {
    id: "call-sun-05",
    dealId: "deal-sundaram",
    title: "Technical follow-up — SSO and data residency",
    startedAt: "2026-02-20T13:00:00+00:00",
    durationMinutes: 41,
    attendeeIds: ["rep-raghavan", "con-ravi", "con-karthik"],
    loggedNote: null,
    recordWrittenAt: "2026-02-20T13:43:00+00:00",
    recordSummary: "SSO answer, residency answer and the missing next meeting logged.",
  },
  {
    id: "call-sun-06",
    dealId: "deal-sundaram",
    title: "Commercial review",
    startedAt: "2026-02-24T10:00:00+00:00",
    durationMinutes: 18,
    attendeeIds: ["rep-raghavan", "con-ravi", "con-sandra"],
    loggedNote: null,
    recordWrittenAt: "2026-02-24T10:20:00+00:00",
    recordSummary: null,
  },
];

/**
 * 12 January, discovery, 32 minutes.
 *
 * Priya logged twenty-two words for this call, at 6:40pm, between two other
 * calls. What she left out is the emotional driver of the entire deal and the
 * objection that resurfaces in week seven.
 */
export const CALL_01_SEGMENTS: TranscriptSegment[] = [
  {
    id: "seg-01-01",
    callId: "call-sun-01",
    timestamp: "00:02:18",
    speakerId: "con-ravi",
    speakerName: "Ravi Menon",
    text: "We run about four hundred pipelines into the warehouse. When one breaks, it breaks silently — the job reports success, the table just doesn't get the rows.",
  },
  {
    id: "seg-01-02",
    callId: "call-sun-01",
    timestamp: "00:06:44",
    speakerId: "con-ravi",
    speakerName: "Ravi Menon",
    text: "Three times this quarter we've found out from someone downstream. The worst one was in November. The CFO presented a revenue chart to the board off a table that hadn't loaded in nine days. I had to sit there while he explained the numbers were wrong. That is not happening to me again.",
  },
  {
    id: "seg-01-03",
    callId: "call-sun-01",
    timestamp: "00:11:52",
    speakerId: "con-ravi",
    speakerName: "Ravi Menon",
    text: "We tried building this internally last year. Two engineers, one quarter. It failed — we could detect a job failing, but not a job succeeding with the wrong data, which is the one that actually hurts. I don't want to spend another quarter on it.",
  },
  {
    id: "seg-01-04",
    callId: "call-sun-01",
    timestamp: "00:19:30",
    speakerId: "con-ravi",
    speakerName: "Ravi Menon",
    text: "Our fiscal year starts in July. I want this live and proven before then, so it's a running cost in the new budget and not a new line item I have to defend.",
  },
  {
    id: "seg-01-05",
    callId: "call-sun-01",
    timestamp: "00:24:07",
    speakerId: "con-ravi",
    speakerName: "Ravi Menon",
    text: "Budget-wise I have room, but Shalini signs anything at this level. She's my VP. She'll want to see it stand up before she puts her name on it.",
  },
  {
    id: "seg-01-06",
    callId: "call-sun-01",
    timestamp: "00:28:41",
    speakerId: "rep-raghavan",
    speakerName: "Priya Raghavan",
    text: "That's helpful. Let me get a technical demo booked with whoever on your side would be running this day to day.",
  },
];

/**
 * 20 February, 41 minutes. SSO and data residency, almost all of it.
 *
 * The line at 00:31:47 is four seconds long, arrives wrapped in reassurance,
 * and sits between an audit-log question and an audit-log answer. It is
 * genuinely easy to miss, and Priya misses it.
 */
export const CALL_05_SEGMENTS: TranscriptSegment[] = [
  {
    id: "seg-05-01",
    callId: "call-sun-05",
    timestamp: "00:00:12",
    speakerId: "rep-raghavan",
    speakerName: "Priya Raghavan",
    text: "Morning both. I've got the security questionnaire open — shall we work straight down it?",
  },
  {
    id: "seg-05-02",
    callId: "call-sun-05",
    timestamp: "00:01:40",
    speakerId: "con-ravi",
    speakerName: "Ravi Menon",
    text: "Yes. Karthik has the SSO section, and then I want to cover data residency before we finish.",
  },
  {
    id: "seg-05-03",
    callId: "call-sun-05",
    timestamp: "00:03:25",
    speakerId: "con-karthik",
    speakerName: "Karthik Iyer",
    text: "We're on Okta. Do you support SAML, and is SCIM provisioning available or is it manual user creation?",
  },
  {
    id: "seg-05-04",
    callId: "call-sun-05",
    timestamp: "00:06:10",
    speakerId: "rep-raghavan",
    speakerName: "Priya Raghavan",
    text: "SAML 2.0, yes, and we have a certified Okta app in their catalogue. SCIM is in beta — I can get you onto it, but I'd rather be straight with you that it's beta than have it surprise you in month two.",
  },
  {
    id: "seg-05-05",
    callId: "call-sun-05",
    timestamp: "00:09:55",
    speakerId: "con-karthik",
    speakerName: "Karthik Iyer",
    text: "That's fine. What about group mapping — can an Okta group map to a role, or do we assign roles inside your product?",
  },
  {
    id: "seg-05-06",
    callId: "call-sun-05",
    timestamp: "00:13:20",
    speakerId: "rep-raghavan",
    speakerName: "Priya Raghavan",
    text: "Group to role, mapped at the connection. So you'd manage membership in Okta and never touch our admin screen after setup.",
  },
  {
    id: "seg-05-07",
    callId: "call-sun-05",
    timestamp: "00:17:05",
    speakerId: "con-ravi",
    speakerName: "Ravi Menon",
    text: "Good. Residency — we are under the DPDP Act now, so anything derived from their data needs to stay in India. Is that a region setting or a separate deployment?",
  },
  {
    id: "seg-05-08",
    callId: "call-sun-05",
    timestamp: "00:20:30",
    speakerId: "rep-raghavan",
    speakerName: "Priya Raghavan",
    text: "Region setting, chosen at workspace creation. Mumbai for India. It's not migratable afterwards, so we'd want to get that right on day one rather than discover it later.",
  },
  {
    id: "seg-05-09",
    callId: "call-sun-05",
    timestamp: "00:24:15",
    speakerId: "con-karthik",
    speakerName: "Karthik Iyer",
    text: "And what actually leaves our network? Are you pulling rows, or just the metrics about the rows?",
  },
  {
    id: "seg-05-10",
    callId: "call-sun-05",
    timestamp: "00:27:40",
    speakerId: "rep-raghavan",
    speakerName: "Priya Raghavan",
    text: "Metrics and schema only — row counts, null rates, freshness, distribution shape. No cell values ever leave. Retention on the metrics is thirteen months by default and configurable down.",
  },
  {
    id: "seg-05-11",
    callId: "call-sun-05",
    timestamp: "00:30:20",
    speakerId: "con-karthik",
    speakerName: "Karthik Iyer",
    text: "Last one from me — the audit log. Can we export it, and in what format? Our compliance team will want it in their SIEM.",
  },
  {
    id: "seg-05-12",
    callId: "call-sun-05",
    timestamp: "00:31:47",
    speakerId: "con-ravi",
    speakerName: "Ravi Menon",
    text: "Oh — one thing. Shalini asked me to look at one other option, just for due diligence. Cerebra, I think? Someone in her network uses them. I'm sure it's fine, I just have to be able to say we compared.",
  },
  {
    id: "seg-05-13",
    callId: "call-sun-05",
    timestamp: "00:32:05",
    speakerId: "rep-raghavan",
    speakerName: "Priya Raghavan",
    text: "Of course, totally normal. Right — Karthik, the audit log. Yes, exportable.",
  },
  {
    id: "seg-05-14",
    callId: "call-sun-05",
    timestamp: "00:33:30",
    speakerId: "con-karthik",
    speakerName: "Karthik Iyer",
    text: "JSON or CSV? And is it a pull, or can you push it to us?",
  },
  {
    id: "seg-05-15",
    callId: "call-sun-05",
    timestamp: "00:36:50",
    speakerId: "rep-raghavan",
    speakerName: "Priya Raghavan",
    text: "Both formats, and there's a webhook if you'd rather we push. I'll send the schema across with the follow-up.",
  },
  {
    id: "seg-05-16",
    callId: "call-sun-05",
    timestamp: "00:39:15",
    speakerId: "con-ravi",
    speakerName: "Ravi Menon",
    text: "That covers it. I'll get the security review dates from our side and come back to you.",
  },
  {
    id: "seg-05-17",
    callId: "call-sun-05",
    timestamp: "00:40:48",
    speakerId: "rep-raghavan",
    speakerName: "Priya Raghavan",
    text: "Perfect. I'll write up the SSO and residency answers so you've got them in one place. Thanks both.",
  },
];

/**
 * 24 February, 18 minutes. Shalini Verma's first and only appearance.
 *
 * She asks two questions. Both are exit ramps. Priya answers both cleanly and
 * hangs up feeling fine.
 */
export const CALL_06_SEGMENTS: TranscriptSegment[] = [
  {
    id: "seg-06-01",
    callId: "call-sun-06",
    timestamp: "00:00:20",
    speakerId: "con-ravi",
    speakerName: "Ravi Menon",
    text: "Shalini, this is Priya from Anvaya. Shalini runs engineering — she's been across the summary but not the detail.",
  },
  {
    id: "seg-06-02",
    callId: "call-sun-06",
    timestamp: "00:01:35",
    speakerId: "con-sandra",
    speakerName: "Shalini Verma",
    text: "Thanks for making the time. I've only got twenty minutes, so I'll be direct — Ravi's happy with the technical side, so I want to understand the commercial shape.",
  },
  {
    id: "seg-06-03",
    callId: "call-sun-06",
    timestamp: "00:04:10",
    speakerId: "rep-raghavan",
    speakerName: "Priya Raghavan",
    text: "The proposal is seventy-two thousand a year on a three-year term, with twelve per cent off if we're signed by the twentieth of March.",
  },
  {
    id: "seg-06-04",
    callId: "call-sun-06",
    timestamp: "00:06:55",
    speakerId: "con-sandra",
    speakerName: "Shalini Verma",
    text: "Is there a month-to-month option? I'd want to understand what it looks like if we aren't locked in for three years.",
  },
  {
    id: "seg-06-05",
    callId: "call-sun-06",
    timestamp: "00:09:30",
    speakerId: "rep-raghavan",
    speakerName: "Priya Raghavan",
    text: "There is — it's list price, so about thirty per cent more over the same period, and it doesn't carry the dedicated onboarding. Most teams your size take the term for that reason.",
  },
  {
    id: "seg-06-06",
    callId: "call-sun-06",
    timestamp: "00:12:15",
    speakerId: "con-sandra",
    speakerName: "Shalini Verma",
    text: "Understood. And what does the annual number look like if we start in July instead of March?",
  },
  {
    id: "seg-06-07",
    callId: "call-sun-06",
    timestamp: "00:14:40",
    speakerId: "rep-raghavan",
    speakerName: "Priya Raghavan",
    text: "Same annual figure, but the March discount wouldn't apply, so you'd be paying the full seventy-two. Starting in March and aligning the renewal to your fiscal year is usually the cleaner route.",
  },
  {
    id: "seg-06-08",
    callId: "call-sun-06",
    timestamp: "00:17:20",
    speakerId: "con-sandra",
    speakerName: "Shalini Verma",
    text: "That's helpful. I'll take it away and come back through Ravi. Thanks for the time.",
  },
];

export const MERIDIAN_TRANSCRIPTS: TranscriptSegment[] = [
  ...CALL_01_SEGMENTS,
  ...CALL_05_SEGMENTS,
  ...CALL_06_SEGMENTS,
];

/**
 * The thread. Three outbound in March, one three-line reply, and nothing else.
 *
 * The 21 February note is the last time anyone at Sundaram answered a question
 * Priya asked. The 10 March reply answers nothing — it is the standard phrasing
 * of a champion who has lost control of his own deal and is embarrassed about
 * it.
 */
export const MERIDIAN_EMAILS: EmailEvent[] = [
  {
    id: "eml-mer-01",
    dealId: "deal-sundaram",
    direction: "inbound",
    sentAt: "2026-02-21T09:12:00+00:00",
    fromName: "Ravi Menon",
    toName: "Priya Raghavan",
    subject: "Re: SSO and residency — written answers",
    body: "Perfect, thanks. Shalini can do Tuesday at 10 for the commercial piece. Twenty minutes is all she has.",
  },
  {
    id: "eml-mer-02",
    dealId: "deal-sundaram",
    direction: "outbound",
    sentAt: "2026-03-02T08:40:00+00:00",
    fromName: "Priya Raghavan",
    toName: "Ravi Menon",
    subject: "Checking in on the proposal",
    body: "Hey Ravi, checking in on the proposal — any questions from Shalini?",
  },
  {
    id: "eml-mer-03",
    dealId: "deal-sundaram",
    direction: "outbound",
    sentAt: "2026-03-05T10:15:00+00:00",
    fromName: "Priya Raghavan",
    toName: "Ravi Menon",
    subject: "Re: Checking in on the proposal",
    body: "Hi Ravi — just floating this back up. Happy to jump on a call if it's easier than email. The 20 March pricing holds until then.",
  },
  {
    id: "eml-mer-04",
    dealId: "deal-sundaram",
    direction: "outbound",
    sentAt: "2026-03-09T09:05:00+00:00",
    fromName: "Priya Raghavan",
    toName: "Ravi Menon",
    subject: "Re: Checking in on the proposal",
    body: "Ravi, tried you on the phone earlier. Is there anything you need from me to move this along on your side?",
  },
  {
    id: "eml-mer-05",
    dealId: "deal-sundaram",
    direction: "inbound",
    sentAt: "2026-03-10T17:48:00+00:00",
    fromName: "Ravi Menon",
    toName: "Priya Raghavan",
    subject: "Re: Checking in on the proposal",
    body: "Sorry, slammed. Still working through it internally. Will circle back.",
  },
];

/**
 * The calendar. Every call has an entry, and then nothing after 24 February.
 *
 * A meeting that was never booked leaves no record anywhere — it is not a field
 * in the CRM, so nobody looks at it. It is the cheapest signal in the whole
 * story and the one that was easiest to see.
 */
export const MERIDIAN_CALENDAR: CalendarEvent[] = [
  {
    id: "cal-mer-01",
    dealId: "deal-sundaram",
    title: "Anvaya / Sundaram — discovery",
    startsAt: "2026-01-12T14:00:00+00:00",
    durationMinutes: 32,
    attendeeNames: ["Priya Raghavan", "Ravi Menon"],
  },
  {
    id: "cal-mer-02",
    dealId: "deal-sundaram",
    title: "Anvaya / Sundaram — technical demo",
    startsAt: "2026-01-19T15:00:00+00:00",
    durationMinutes: 55,
    attendeeNames: ["Priya Raghavan", "Ravi Menon", "Karthik Iyer"],
  },
  {
    id: "cal-mer-03",
    dealId: "deal-sundaram",
    title: "Anvaya / Sundaram — POC kickoff",
    startsAt: "2026-01-28T10:00:00+00:00",
    durationMinutes: 45,
    attendeeNames: ["Priya Raghavan", "Ravi Menon", "Karthik Iyer"],
  },
  {
    id: "cal-mer-04",
    dealId: "deal-sundaram",
    title: "Anvaya / Sundaram — pilot review",
    startsAt: "2026-02-11T15:30:00+00:00",
    durationMinutes: 38,
    attendeeNames: ["Priya Raghavan", "Ravi Menon"],
  },
  {
    id: "cal-mer-05",
    dealId: "deal-sundaram",
    title: "Anvaya / Sundaram — SSO and data residency",
    startsAt: "2026-02-20T13:00:00+00:00",
    durationMinutes: 41,
    attendeeNames: ["Priya Raghavan", "Ravi Menon", "Karthik Iyer"],
  },
  {
    id: "cal-mer-06",
    dealId: "deal-sundaram",
    title: "Anvaya / Sundaram — commercial review",
    startsAt: "2026-02-24T10:00:00+00:00",
    durationMinutes: 18,
    attendeeNames: ["Priya Raghavan", "Ravi Menon", "Shalini Verma"],
  },
];

/**
 * CRM field history.
 *
 * Read the last three entries together: on 14 February Priya moved the deal to
 * Negotiation, set Commit, and set 75% probability. Nothing has been written
 * since. Everything that happened after that date — the competitor, the buyer's
 * two questions, the empty calendar, the silence — is absent from the only
 * record the company forecasts from.
 */
export const MERIDIAN_CRM_HISTORY: CRMFieldChange[] = [
  {
    id: "crm-mer-01",
    dealId: "deal-sundaram",
    field: "Stage",
    previousValue: "",
    newValue: "Qualification",
    changedAt: "2026-01-08T09:14:00+00:00",
    changedBy: "Priya Raghavan",
  },
  {
    id: "crm-mer-02",
    dealId: "deal-sundaram",
    field: "Close Date",
    previousValue: "",
    newValue: "2026-04-08",
    changedAt: "2026-01-08T09:14:00+00:00",
    changedBy: "System",
  },
  {
    id: "crm-mer-03",
    dealId: "deal-sundaram",
    field: "Stage",
    previousValue: "Qualification",
    newValue: "Discovery",
    changedAt: "2026-01-12T18:40:00+00:00",
    changedBy: "Priya Raghavan",
  },
  {
    id: "crm-mer-04",
    dealId: "deal-sundaram",
    field: "Amount",
    previousValue: "",
    newValue: "₹72,00,000",
    changedAt: "2026-01-12T18:40:00+00:00",
    changedBy: "Priya Raghavan",
  },
  {
    id: "crm-mer-05",
    dealId: "deal-sundaram",
    field: "Close Date",
    previousValue: "2026-04-08",
    newValue: "2026-03-20",
    changedAt: "2026-01-12T18:41:00+00:00",
    changedBy: "Priya Raghavan",
  },
  {
    id: "crm-mer-06",
    dealId: "deal-sundaram",
    field: "Stage",
    previousValue: "Discovery",
    newValue: "Pilot",
    changedAt: "2026-01-28T17:05:00+00:00",
    changedBy: "Priya Raghavan",
  },
  {
    id: "crm-mer-07",
    dealId: "deal-sundaram",
    field: "Stage",
    previousValue: "Pilot",
    newValue: "Proposal",
    changedAt: "2026-02-11T18:12:00+00:00",
    changedBy: "Priya Raghavan",
  },
  {
    id: "crm-mer-08",
    dealId: "deal-sundaram",
    field: "Stage",
    previousValue: "Proposal",
    newValue: "Negotiation",
    changedAt: "2026-02-14T16:20:00+00:00",
    changedBy: "Priya Raghavan",
  },
  {
    id: "crm-mer-09",
    dealId: "deal-sundaram",
    field: "Forecast Category",
    previousValue: "Best Case",
    newValue: "Commit",
    changedAt: "2026-02-14T16:20:00+00:00",
    changedBy: "Priya Raghavan",
  },
  {
    id: "crm-mer-10",
    dealId: "deal-sundaram",
    field: "Probability",
    previousValue: "50%",
    newValue: "75%",
    changedAt: "2026-02-14T16:20:00+00:00",
    changedBy: "Priya Raghavan",
  },
];

/* -------------------------------------------------------------------------- */
/* What the product produced from the 20 February call                         */
/* -------------------------------------------------------------------------- */

/**
 * The three CRM fields written automatically after the call.
 *
 * Deliberately absent: Stage, Forecast Category, Probability, Close Date. Those
 * are the four fields Priya's commission is computed from, and the product does
 * not touch them. Automating those would be the same product with the trust
 * removed.
 *
 * The third write is the quiet one. Ravi said on 12 January that Shalini signs
 * anything at this level; nine weeks later she still is not on the record as
 * the economic buyer, because nobody typed it in.
 */
export const MERIDIAN_PROPOSED_WRITES: ProposedCRMWrite[] = [
  {
    id: "write-mer-01",
    dealId: "deal-sundaram",
    field: "Competitor",
    previousValue: "",
    newValue: "Cerebra",
    sourceSignalId: "sig-sun-competitor",
  },
  {
    id: "write-mer-02",
    dealId: "deal-sundaram",
    field: "Next Step",
    previousValue: "Follow up with Ravi",
    newValue: "Get Shalini Verma on a call before the security review",
    sourceSignalId: "sig-sun-competitor",
  },
  {
    id: "write-mer-03",
    dealId: "deal-sundaram",
    field: "Contact Roles",
    previousValue: "Ravi Menon — Champion",
    newValue: "Ravi Menon — Champion · Shalini Verma — Economic Buyer",
    sourceSignalId: "sig-sun-buyer-absent",
  },
];

/**
 * Three things Ravi said on 12 January that never made it into the CRM.
 *
 * Priya logged twenty-two words for that call, at 6:40pm, between two other
 * calls. She was not being careless — there is no version of her Tuesday with
 * two spare hours in it. These are the lines that would change how she runs the
 * conversation with Shalini, and no amount of diligence would have recovered
 * them nine weeks later.
 */
export const MERIDIAN_RETRIEVED_FACTS: RetrievedFact[] = [
  {
    id: "fact-mer-01",
    dealId: "deal-sundaram",
    summary:
      "Ravi's reason for buying is not uptime. It is that he had to sit in a board meeting while the CFO explained the numbers were wrong.",
    evidence: {
      sourceType: "call",
      sourceLabel: "Sundaram call, 12 Jan",
      timestamp: "00:06:44",
      verbatim:
        "The worst one was in November. The CFO presented a revenue chart to the board off a table that hadn't loaded in nine days. I had to sit there while he explained the numbers were wrong. That is not happening to me again.",
      speaker: "Ravi Menon",
      statedFact: null,
      callId: "call-sun-01",
      segmentId: "seg-01-02",
    },
  },
  {
    id: "fact-mer-02",
    dealId: "deal-sundaram",
    summary:
      "They already tried building it. If Shalini raises internal build as the cheaper option, Ravi has the answer and it is his own.",
    evidence: {
      sourceType: "call",
      sourceLabel: "Sundaram call, 12 Jan",
      timestamp: "00:11:52",
      verbatim:
        "We tried building this internally last year. Two engineers, one quarter. It failed — we could detect a job failing, but not a job succeeding with the wrong data, which is the one that actually hurts.",
      speaker: "Ravi Menon",
      statedFact: null,
      callId: "call-sun-01",
      segmentId: "seg-01-03",
    },
  },
  {
    id: "fact-mer-03",
    dealId: "deal-sundaram",
    summary:
      "July is not a preference, it is a budget cycle. That is the reason a fortnight of delay costs them something, and it is Shalini's reason rather than Ravi's.",
    evidence: {
      sourceType: "call",
      sourceLabel: "Sundaram call, 12 Jan",
      timestamp: "00:19:30",
      verbatim:
        "Our fiscal year starts in July. I want this live and proven before then, so it's a running cost in the new budget and not a new line item I have to defend.",
      speaker: "Ravi Menon",
      statedFact: null,
      callId: "call-sun-01",
      segmentId: "seg-01-04",
    },
  },
];

/**
 * The follow-up, drafted and ready to send.
 *
 * The test for this email is whether a real AE would send it after one small
 * edit. It answers the two questions actually asked on the call, and it asks
 * for Shalini — with a genuine business reason she would recognise, not a
 * pretext. It does not mention Cerebra. Naming the competitor in writing to the
 * champion is how a rep loses a champion.
 */
export const MERIDIAN_DRAFT_EMAIL: DraftEmail = {
  id: "draft-mer-01",
  dealId: "deal-sundaram",
  toName: "Ravi Menon",
  subject: "SSO and residency, in writing — plus one ask",
  body: [
    "Ravi — good call. Writing up the two that matter so you and Karthik have them in one place for the security review.",
    "SSO: SAML 2.0, and we're a certified app in Okta's catalogue. Group-to-role mapping happens at the connection, so membership stays in Okta and nobody touches our admin screen after setup. SCIM provisioning is in beta — I'd rather you hear that from me now than find it in month two.",
    "Data residency: the region is set at workspace creation, Mumbai for India, and it isn't migratable afterwards. That makes it a day-one decision rather than a later one. Only metrics and schema leave your network — row counts, null rates, freshness, distribution shape. No cell values, ever. Retention is thirteen months by default and we can take it down.",
    "One ask. Back in January you said the fiscal year starts in July and you wanted this live and proven before then. If that's still the shape of it, it's worth putting twenty minutes with Shalini in the diary in the next fortnight — not a demo, but so she can put the residency and retention questions to us directly ahead of the security review instead of getting them second-hand. It is the single fastest way to keep a July start realistic.",
  ],
  signOff: "Priya",
  draftedAt: "2026-02-20T13:44:00+00:00",
  /* Still unsent. The deal view is the screen where she sends it, so the
     prototype cannot pretend it has already gone. */
  sentAt: null,
};

/**
 * Where each paragraph of the draft came from, by transcript segment.
 *
 * Segment IDS ONLY, not evidence objects. The receipt is built from the
 * transcript at render time by `getEvidenceForSegment`, so a paragraph cannot
 * cite a sentence the recording does not contain — which is the one failure
 * that would discredit the entire screen.
 *
 * Parallel to `MERIDIAN_DRAFT_EMAIL.body` by index. An empty array is a
 * paragraph with no source, and the screen is built to say so rather than to
 * hide it; there are none in this draft, and if one ever appears that is the
 * product writing something nobody said.
 *
 * ONE SEGMENT PER PARAGRAPH, and the array survives for the case where that
 * stops being true. Paragraphs two and three each make a second claim from a
 * second line — group-to-role mapping at `seg-05-06`, retention at
 * `seg-05-10` — and both of those sit inside the cited segment's own ±3
 * expansion, so the evidence is one click away rather than absent. Citing both
 * outright put six receipts on one screen, which is six of the accent's
 * expand links where the screen should carry one action.
 *
 * The fourth paragraph is the interesting one: its segment is from the 12
 * January call, six weeks before this one. That is retrieval doing something
 * Priya could not, and it is the whole argument for the feature.
 */
export const MERIDIAN_DRAFT_SOURCES: string[][] = [
  ["seg-05-02"],
  ["seg-05-04"],
  ["seg-05-08"],
  ["seg-01-04"],
];

/**
 * What the draft did not do.
 *
 * The restraint argument in miniature, and the reason a rep sends this after
 * one small edit rather than rewriting it. Three refusals, each of which a
 * worse product would have got wrong in the direction of sounding decisive.
 */
export const MERIDIAN_DRAFT_RESTRAINT =
  "It made no commitment, quoted no price, and set no date that was not already agreed. It does not mention Cerebra: naming a competitor in writing to your champion is how a rep loses a champion.";
