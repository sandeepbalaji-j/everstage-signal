import type { CommissionImpact } from "./types";

/**
 * Priya's Crystal numbers — Everstage's existing live payout forecast, computed
 * from her own pipeline.
 *
 * This is the mechanism, and it is worth being precise about why. Crystal is
 * not a villain and it is not a bug. It is a genuinely good feature: it shows a
 * rep what her quarter is worth as it changes. But because it is live, and
 * because payout is computed from forecast category, moving Sundaram out of
 * Commit does not just change a manager's spreadsheet. It changes a number
 * Priya can see, today, in rupees.
 *
 * That is the cost of honesty in the current product. $6,120 and an accelerator
 * she falls back under. Nothing in the design can wave that away — the
 * disclosure screen exists to break the link between flagging a risk and
 * lowering a forecast, which is the only honest way to make telling the truth
 * cheap.
 *
 * Arithmetic, so it can be checked:
 *   $96,000 closed-won + $138,000 in Commit           = $234,000  → 104%
 *   remove Sundaram's $72,000                         = $162,000  →  72%
 *   payout with:    $225,000 × 8% + $9,000 × 12%      = $19,080
 *   payout without: $162,000 × 8%                     = $12,960
 *   delta                                             =  $6,120
 */

export const PRIYA_MERIDIAN_COMMISSION: CommissionImpact = {
  repId: "rep-raghavan",
  dealId: "deal-sundaram",
  quota: 2_25_00_000,
  attainmentWithDeal: 1.04,
  attainmentWithoutDeal: 0.72,
  acceleratorThreshold: 1.0,
  baseRate: 0.08,
  acceleratedRate: 0.12,
  payoutWithDeal: 19_08_000,
  payoutWithoutDeal: 12_96_000,
  payoutDelta: 6_12_000,
};

export const COMMISSION_IMPACTS: CommissionImpact[] = [
  PRIYA_MERIDIAN_COMMISSION,
];
