/**
 * What Signal actually wrote, field by field.
 *
 * WHY THIS FILE EXISTS
 *
 * The product used to claim it wrote to the CRM and offer this as evidence:
 * "Technical qualification answers logged." A sales manager reads that and asks
 * which field — because a longer notes field is exactly the artifact reps
 * already produce and nobody reads. If that is the automation, the product has
 * made a useless thing cheaper to make.
 *
 * Managers do not forecast off notes. They forecast off Next Step, Contact
 * Roles, Competitor and whatever qualification framework the company runs. So
 * every write here names its field, carries the value before and after, and can
 * be pointed at.
 *
 * The word "logged" appears nowhere in this file or in any screen that reads
 * it. It was doing no work.
 *
 * WHAT IS NEVER HERE: stage, forecast_category, probability, close_date. Those
 * are the four fields the rep's commission is computed from, and the UI says so
 * rather than leaving it to be noticed.
 */

import type { CrmWrite, CrmFieldKey, RefusedFieldKey } from "./types";
import { ALL_CALL_INDEX } from "./call-index";

export const CRM_FIELD_LABEL: Record<CrmFieldKey, string> = {
  next_step: "Next Step",
  contact_roles: "Contact Roles",
  competitor: "Competitor",
  pain_metrics: "Pain / Metrics",
  decision_criteria: "Decision Criteria",
  blockers: "Blockers",
  call_summary: "Call Summary",
};

/** Constant across every deal. Signal does not touch these. */
export const REFUSED_FIELDS: { key: RefusedFieldKey; label: string }[] = [
  { key: "stage", label: "Stage" },
  { key: "forecast_category", label: "Forecast" },
  { key: "probability", label: "Probability" },
  { key: "close_date", label: "Close Date" },
];

/**
 * [callId, field, previousValue, newValue, editedByRep?]
 *
 * Authored per call rather than generated, because a generated value is a
 * placeholder with extra steps. Longer calls carry more writes; a twenty-minute
 * check-in carries one.
 *
 * `null` for previousValue means the field had never been filled.
 */
type Row = [string, CrmFieldKey, string | null, string, boolean?];

const ROWS: Row[] = [
  /* ---------------------------------------------------- Sundaram, the story */
  ["call-sun-01", "pain_metrics", null,
    "Three silent pipeline failures this quarter; one reached the board"],
  ["call-sun-01", "next_step", null, "Send technical overview, book demo"],
  ["call-sun-02", "decision_criteria", null,
    "Data residency, SSO, SCIM timing"],
  ["call-sun-02", "contact_roles", null, "Ravi Menon (Champion)"],
  ["call-sun-02", "next_step", "Send technical overview, book demo",
    "Stand up the POC on their staging data"],
  ["call-sun-03", "blockers", null,
    "Security review cannot start until residency is confirmed in writing"],
  ["call-sun-03", "next_step", "Stand up the POC on their staging data",
    "Review pilot results with Ravi"],
  ["call-sun-04", "call_summary", null,
    "Pilot results reviewed. Ravi satisfied on detection coverage. Proposal to follow."],
  ["call-sun-04", "next_step", "Review pilot results with Ravi",
    "Follow up with Ravi"],
  /* The 20 February call. This is the one the whole prototype is about: the
     Competitor field had been empty for nine weeks, and Shalini had never been
     recorded as the person who signs. */
  ["call-sun-05", "competitor", null, "Cerebra"],
  ["call-sun-05", "contact_roles", "Ravi Menon (Champion)",
    "Ravi Menon (Champion) · Shalini Verma (Economic Buyer) · Karthik Iyer (Technical Evaluator)"],
  ["call-sun-05", "call_summary", null,
    "SSO and residency answered in full. Nothing booked after this call."],

  /* --------------------------------------------------------------- Arka */
  ["call-ark-01", "competitor", null, "Datamark"],
  ["call-ark-01", "next_step", "Send alerting overview",
    "Pricing session with Divya, 26 Feb", true],
  ["call-ark-01", "contact_roles", "Divya Raman (Economic Buyer)",
    "Divya Raman (Economic Buyer) · Imran Shaikh (Technical Evaluator)"],
  ["call-ark-01", "decision_criteria", null,
    "Alert routing, on-call integration, pricing at 40 pipelines"],

  /* ------------------------------------------------------- Kaveri (Meera) */
  ["call-kav-01", "next_step", "Agree migration plan",
    "Ishita Sen on the next call directly"],
  ["call-kav-01", "call_summary", null,
    "Migration plan agreed. Rahul driving it without Ishita until March."],

  /* ============================ Priya's week ============================== */

  /* Mon 16 Feb */
  ["call-wk-01", "decision_criteria", null,
    "21 CFR Part 11 audit trail, validation protocol, India hosting"],
  ["call-wk-01", "next_step", "Send validation overview",
    "Audit trail spec in writing before the protocol review", true],
  ["call-wk-01", "contact_roles", null,
    "Sneha Nadar (Champion) · Kiran Dutta (Technical Evaluator)"],
  ["call-wk-02", "next_step", "Confirm renewal date",
    "Renewal scope agreed, pricing to follow"],
  ["call-wk-02", "contact_roles", null, "Deepa Verma (Economic Buyer)"],
  ["call-wk-03", "contact_roles", null, "Varun Saxena (Champion)"],
  ["call-wk-03", "next_step", null, "Send the ingestion one-pager"],
  ["call-wk-04", "call_summary", null,
    "Pilot on schedule. Depots three and four go live next week."],
  ["call-wk-04", "next_step", "Check in on depot two",
    "Onboard depots three and four", true],
  ["call-wk-04", "contact_roles", null,
    "Yusuf Karim (Champion) · Swati Joshi (Economic Buyer)"],
  ["call-wk-04", "decision_criteria", null,
    "Depot-level rollout, offline tolerance, per-vehicle pricing"],

  /* Tue 17 Feb */
  ["call-wk-05", "decision_criteria", null,
    "Audit retention, SSO, per-pipeline pricing"],
  ["call-wk-05", "next_step", "Send commercial summary",
    "Close the two open commercial points"],
  ["call-wk-05", "contact_roles", null,
    "Rahul Bakshi (Champion) · Ishita Sen (Economic Buyer)"],
  ["call-wk-05", "blockers", null, "Audit runs until March; Ishita unavailable"],
  ["call-wk-06", "next_step", null, "Technical qualification with their lead"],
  ["call-wk-06", "pain_metrics", null,
    "Two release regressions last quarter caught by customers first"],
  ["call-wk-06", "contact_roles", null, "Neha Kulkarni (Champion)"],
  ["call-wk-07", "next_step", "Scope second region",
    "Procurement sign-off for the second region"],
  ["call-wk-07", "contact_roles", null,
    "Ananya Bose (Champion) · Manish Gupta (Procurement)"],
  ["call-wk-07", "decision_criteria", null,
    "Regional data separation, existing contract paper"],
  ["call-wk-08", "next_step", null, "Send the evaluation outline"],
  ["call-wk-09", "next_step", "Send contract",
    "Return redlines with our position on three clauses"],
  ["call-wk-09", "blockers", null, "Three open redlines with their legal team"],
  ["call-wk-09", "contact_roles", null,
    "Girish Prabhu (Champion) · Pooja Mehta (Procurement)"],
  ["call-wk-09", "decision_criteria", null,
    "Liability cap, termination notice, uptime commitment"],

  /* Wed 18 Feb */
  ["call-wk-10", "decision_criteria", null,
    "Claims system integration, SOC 2, named-user pricing"],
  ["call-wk-10", "next_step", "Book workflow session",
    "Map our coverage against their claims workflow"],
  ["call-wk-10", "contact_roles", null,
    "Aarti Deshmukh (Champion) · Sunil Rane (Economic Buyer)"],
  ["call-wk-10", "pain_metrics", null,
    "Claims data quality issues surfacing at month-end close"],
  ["call-wk-11", "next_step", null, "Scope a store-ops pilot"],
  ["call-wk-11", "contact_roles", null, "Rajat Sinha (Champion)"],
  ["call-wk-11", "decision_criteria", null,
    "Store-level granularity, POS integration, rollout pace"],
  ["call-wk-12", "blockers", null,
    "Sample extract outstanding since 4 Feb; chased twice", true],
  ["call-wk-12", "next_step", "Review batch reporting",
    "Chase the sample extract a third time", true],
  ["call-wk-12", "contact_roles", null, "Ashok Nambiar (Technical Evaluator)"],
  ["call-wk-12", "decision_criteria", null,
    "Batch reporting cadence, on-prem extract, validation evidence"],
  ["call-wk-13", "next_step", null, "Send the matter-management note"],

  /* Thu 19 Feb */
  ["call-wk-14", "next_step", "Review usage",
    "Renewal proposal against actual usage"],
  ["call-wk-14", "contact_roles", null, "Leela Pai (Economic Buyer)"],
  ["call-wk-14", "decision_criteria", null,
    "Usage against contracted tier, multi-site rollout"],
  ["call-wk-15", "next_step", "Plan Plant 2",
    "Rollout after the migration blackout ends on the 27th"],
  ["call-wk-15", "blockers", null,
    "Plant 2 migration blackout until 27 Feb"],
  ["call-wk-15", "contact_roles", null,
    "Nikhil Rao (Champion) · Sanjay Pillai (Technical Evaluator)"],
  ["call-wk-15", "decision_criteria", null,
    "Plant-by-plant rollout, OT network isolation, shift-pattern reporting"],
  ["call-wk-16", "next_step", null, "Second call with their ops lead"],
  ["call-wk-16", "contact_roles", null, "Radha Iyengar (Champion)"],
  ["call-wk-17", "blockers", null,
    "DPDP addendum sitting with their legal team, no date returned"],
  ["call-wk-17", "next_step", "Send DPDP addendum",
    "Get a date from their legal team", true],
  ["call-wk-17", "contact_roles", null,
    "Sameer Joshi (Champion) · Anjali Sethi (Procurement)"],
  ["call-wk-17", "decision_criteria", null,
    "DPDP terms, India hosting, incident notification window"],

  /* Fri 20 Feb */
  ["call-wk-18", "next_step",
    "Audit trail spec in writing before the protocol review",
    "Protocol review once the spec is signed off"],
  ["call-wk-19", "next_step", "Renewal scope agreed, pricing to follow",
    "Renewal pricing decision by the 27th"],
  ["call-wk-19", "decision_criteria", null,
    "Renewal pricing, seat count, contract length"],
  ["call-wk-20", "next_step", "Onboard depots three and four",
    "Depot four onboarding, week commencing 23 Feb"],
  ["call-wk-21", "decision_criteria", null,
    "Release gating, CI integration, seat pricing"],
  ["call-wk-21", "next_step", "Technical qualification with their lead",
    "Proposal once the CI integration is confirmed"],
];

/**
 * Expanded into records, with ids and timestamps derived from the call rather
 * than authored separately — a write happens when the call is written up, and
 * two sources of truth for that would drift.
 */
export const CRM_WRITES: CrmWrite[] = ROWS.map(
  ([callId, field, previousValue, newValue, editedByRep], index) => {
    const call = ALL_CALL_INDEX[callId];
    return {
      id: `crmw-${String(index + 1).padStart(3, "0")}`,
      field,
      dealId: call?.dealId ?? "",
      callId,
      previousValue,
      newValue,
      writtenAt: call?.recordWrittenAt ?? call?.startedAt ?? "",
      editedByRep: editedByRep ?? false,
    };
  }
);

/**
 * The baseline, six weeks ago.
 *
 * Stated rather than derived: the prototype does not model CRM history, and
 * pretending to compute a number from data that does not exist would be worse
 * than admitting it is a fixture. These are the numbers a RevOps team would
 * pull from a field-history report, and they are realistically bad.
 */
/**
 * The denominator these baselines were measured against — Priya's book.
 *
 * Held separately so the team view can scale them as a RATE rather than
 * summing eight per-rep counts, which would produce a baseline larger than the
 * book it is measured against.
 */
export const COMPLETENESS_BASELINE_OF = 19;

export const COMPLETENESS_BASELINE: Record<string, number> = {
  next_step: 6,
  contact_roles: 4,
  decision_criteria: 3,
  /* Of the five deals where a competitor was actually named on a call, three
     had made it into the field. Sundaram and Arka had not. Scaled against
     five rather than nineteen, because that is its denominator. */
  competitor: 3,
};

/** Competitor is measured against the deals where one exists, not the book. */
export const COMPETITOR_BASELINE_OF = 5;

/* ==========================================================================
   THE CONFLICT CASE

   The hardest question anyone asks about CRM automation: what happens when the
   product wants to write a field a person already filled in by hand.

   The answer this product gives is that it does not overwrite, and it does not
   silently agree either. It keeps both, stamps both, and waits. On Sundaram,
   Priya typed a Next Step on 18 February off the back of a pricing thread; the
   20 February call then produced a different one. Neither is wrong and the
   product cannot tell which she means, so it shows what it heard and stops.

   ONE CONFLICT, DELIBERATELY. This exists to answer a question, not to model a
   general merge system. A panel with four unresolved fields would be an inbox,
   and an inbox is the thing the rep already ignores.
   ========================================================================== */

export interface CrmConflict {
  dealId: string;
  field: CrmFieldKey;
  /** What the rep typed, and when she typed it. */
  repValue: string;
  repWrittenAt: string;
  /** What the call said, where it came from, and when. */
  heardValue: string;
  heardAt: string;
  callId: string;
}

export const CRM_CONFLICTS: CrmConflict[] = [
  {
    dealId: "deal-sundaram",
    field: "next_step",
    repValue: "Follow up with Ravi on pricing",
    repWrittenAt: "2026-02-18T17:20:00+00:00",
    heardValue: "Get Shalini Verma on a call before the security review",
    heardAt: "2026-02-20T13:43:00+00:00",
    callId: "call-sun-05",
  },
];

/** The line the panel states beside it. Exact, because the question is. */
export const CRM_CONFLICT_RULE =
  "Signal does not overwrite a field a person wrote. It shows what it heard and waits.";

