import type {
  CRMFieldChange,
  CallRecord,
  EmailEvent,
  TranscriptSegment,
} from "./types";

/**
 * Supporting evidence for the deals that are not Sundaram.
 *
 * These exist so that every signal outside Sundaram still has a real receipt
 * behind it. The Arka call in particular carries the deliberately marginal
 * competitor mention — the one the product gets wrong, which Phase 7 is built
 * around. It is written to be genuinely ambiguous rather than obviously bogus:
 * a competitor really is named on a recorded call, by someone with no say in
 * the decision, in the middle of a question about alert routing.
 */

export const OTHER_CALLS: CallRecord[] = [
  {
    id: "call-kav-01",
    dealId: "deal-tessera-otieno",
    title: "Migration plan review",
    startedAt: "2026-02-19T14:00:00+00:00",
    durationMinutes: 25,
    attendeeIds: ["rep-krishnan", "con-nowak"],
    loggedNote: "Migration plan agreed. Rahul taking it forward internally.",
    recordWrittenAt: "2026-02-19T14:27:00+00:00",
    recordSummary: "Migration plan logged.",
  },
  {
    id: "call-ark-01",
    dealId: "deal-arka",
    title: "Alerting and integrations",
    startedAt: "2026-02-18T15:00:00+00:00",
    durationMinutes: 40,
    attendeeIds: ["rep-raghavan", "con-dunne", "con-ortiz"],
    loggedNote: "Walked through alert routing. Pricing session booked for 26th.",
    recordWrittenAt: "2026-02-18T15:42:00+00:00",
    recordSummary: "Alert routing notes logged; pricing session added to the diary.",
  },
];

export const HALBERD_SEGMENTS: TranscriptSegment[] = [
  {
    id: "seg-hal-01",
    callId: "call-ark-01",
    timestamp: "00:24:30",
    speakerId: "con-dunne",
    speakerName: "Divya Raman",
    text: "The thing I care about is that the right person gets woken up. Right now everything lands in one inbox and gets triaged in the morning, which is too late.",
  },
  {
    id: "seg-hal-02",
    callId: "call-ark-01",
    timestamp: "00:26:12",
    speakerId: "con-ortiz",
    speakerName: "Imran Shaikh",
    text: "A mate of mine at Kavach runs Datamark for this — I've never used it myself. Anyway, the question is whether your alerts can route to a PagerDuty service or only to email.",
  },
  {
    id: "seg-hal-03",
    callId: "call-ark-01",
    timestamp: "00:27:05",
    speakerId: "rep-raghavan",
    speakerName: "Priya Raghavan",
    text: "PagerDuty, Opsgenie, or a webhook, and you can route by table owner so the person who owns the pipeline is the one who gets paged.",
  },
  {
    id: "seg-hal-04",
    callId: "call-ark-01",
    timestamp: "00:29:48",
    speakerId: "con-dunne",
    speakerName: "Divya Raman",
    text: "That's exactly it. Send me what that costs at our volume and I'll take it to the twenty-sixth with a number in hand.",
  },
];

/**
 * 19 February, Kaveri. Twenty-five minutes, and one sentence at 00:18:22 that
 * a busy AE would hear as helpful.
 *
 * Rahul is not hiding anything. He is doing his champion a favour by not
 * bothering her — which is exactly how a deal quietly loses the only person who
 * can sign it.
 */
export const KESTREL_SEGMENTS: TranscriptSegment[] = [
  {
    id: "seg-kes-01",
    callId: "call-kav-01",
    timestamp: "00:14:05",
    speakerId: "con-nowak",
    speakerName: "Rahul Bakshi",
    text: "The migration plan looks right to me. I want to run the rollback story past our risk people, but I do not expect a problem there.",
  },
  {
    id: "seg-kes-02",
    callId: "call-kav-01",
    timestamp: "00:16:40",
    speakerId: "rep-krishnan",
    speakerName: "Meera Krishnan",
    text: "Should I get Ishita on the next one? She had the questions about the audit trail last time and I would rather answer them to her directly.",
  },
  {
    id: "seg-kes-03",
    callId: "call-kav-01",
    timestamp: "00:18:22",
    speakerId: "con-nowak",
    speakerName: "Rahul Bakshi",
    text: "Ishita's deep in the audit until March, so I'll drive this from here. Easier than trying to get time with her.",
  },
  {
    id: "seg-kes-04",
    callId: "call-kav-01",
    timestamp: "00:20:10",
    speakerId: "rep-krishnan",
    speakerName: "Meera Krishnan",
    text: "Understood. I'll keep the summaries short enough that you can forward them without editing.",
  },
  {
    id: "seg-kes-05",
    callId: "call-kav-01",
    timestamp: "00:23:35",
    speakerId: "con-nowak",
    speakerName: "Rahul Bakshi",
    text: "Perfect. Send me the revised numbers and I'll get them in front of the right people when the audit clears.",
  },
];

export const VANTAGE_EMAILS: EmailEvent[] = [
  {
    id: "eml-van-01",
    dealId: "deal-annapurna",
    direction: "outbound",
    sentAt: "2026-02-14T09:30:00+00:00",
    fromName: "Priya Raghavan",
    toName: "Kavya Reddy",
    subject: "Pricing for the director review",
    body: "Kavya — pricing attached, broken out the way you asked so the per-pipeline number is visible. Shout if your director wants it cut differently.",
  },
  {
    id: "eml-van-02",
    dealId: "deal-annapurna",
    direction: "inbound",
    sentAt: "2026-02-14T09:34:00+00:00",
    fromName: "Kavya Reddy",
    toName: "Priya Raghavan",
    subject: "Automatic reply: Pricing for the director review",
    body: "I am out of the office until Wednesday 18 February with limited access to email.",
  },
];

/**
 * Narmada's field history — the evidence its own signal cites.
 *
 * Read the dates: the close date has said 27 February since 6 January while the
 * stage moved twice underneath it. Neither field is wrong on its own. Together
 * they say nobody has re-examined the date since the deal was qualified.
 */
export const NORTHGATE_CRM_HISTORY: CRMFieldChange[] = [
  {
    id: "crm-ngb-01",
    dealId: "deal-narmada-bello",
    field: "Close Date",
    previousValue: "",
    newValue: "2026-02-27",
    changedAt: "2026-01-06T10:20:00+00:00",
    changedBy: "Ananya Bose",
  },
  {
    id: "crm-ngb-02",
    dealId: "deal-narmada-bello",
    field: "Stage",
    previousValue: "Discovery",
    newValue: "Proposal",
    changedAt: "2026-01-23T14:05:00+00:00",
    changedBy: "Ananya Bose",
  },
  {
    id: "crm-ngb-03",
    dealId: "deal-narmada-bello",
    field: "Stage",
    previousValue: "Proposal",
    newValue: "Negotiation",
    changedAt: "2026-02-10T11:40:00+00:00",
    changedBy: "Ananya Bose",
  },
  {
    id: "crm-ngb-04",
    dealId: "deal-narmada-bello",
    field: "Forecast Category",
    previousValue: "Best Case",
    newValue: "Commit",
    changedAt: "2026-02-10T11:40:00+00:00",
    changedBy: "Ananya Bose",
  },
];

/** Lohit's thread, which stops on the 11th. Sanjay's dismissal explains why. */
export const IRONVALE_EMAILS: EmailEvent[] = [
  {
    id: "eml-irc-01",
    dealId: "deal-lohit-chen",
    direction: "inbound",
    sentAt: "2026-02-11T10:30:00+00:00",
    fromName: "Nikhil Rao",
    toName: "Sanjay Pillai",
    subject: "Re: Plant 2 proposal",
    body: "Thanks Sanjay. Fair warning — the whole platform team is on the Plant 2 migration until the 27th, so this will sit for a fortnight. Not a lack of interest.",
  },
  {
    id: "eml-irc-02",
    dealId: "deal-lohit-chen",
    direction: "outbound",
    sentAt: "2026-02-16T09:15:00+00:00",
    fromName: "Sanjay Pillai",
    toName: "Nikhil Rao",
    subject: "Re: Plant 2 proposal",
    body: "Understood — I'll leave it with you and pick it up after the 27th. Shout if anything changes.",
  },
];
