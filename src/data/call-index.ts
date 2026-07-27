/**
 * Every call, by id.
 *
 * Exists so `crm-writes.ts` can derive a write's deal and timestamp from the
 * call it came from without importing `index.ts`, which imports it back. A
 * write happens when the call is written up; two hand-maintained sources for
 * that date would drift the first time a call moved.
 */

import { MERIDIAN_CALLS } from "./meridian";
import { OTHER_CALLS } from "./other-deals";
import { WEEK_CALLS } from "./week";
import type { CallRecord } from "./types";

export const ALL_CALL_RECORDS: CallRecord[] = [
  ...MERIDIAN_CALLS,
  ...OTHER_CALLS,
  ...WEEK_CALLS,
];

export const ALL_CALL_INDEX: Record<string, CallRecord> = Object.fromEntries(
  ALL_CALL_RECORDS.map((call) => [call.id, call])
);
