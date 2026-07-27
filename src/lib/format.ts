/**
 * Display formatting.
 *
 * Fixtures store ISO datetimes and raw numbers; every "20 Feb" and "$72,000" in
 * the UI is produced here. Nothing is formatted inline in a component, so the
 * day a date format changes it changes in one place.
 *
 * Built on Intl, which is in the platform — a date library would be a
 * dependency for work the browser already does.
 *
 * Everything runs in UTC on purpose. The fixtures are a fixed narrative, not
 * live data, and rendering them in the viewer's local timezone would quietly
 * shift the 20 February call into the 19th for anyone west of London.
 */

const DAY = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

const TIME = new Intl.DateTimeFormat("en-GB", {
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
  timeZone: "UTC",
});

const WEEKDAY = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  timeZone: "UTC",
});

const CLOCK = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: "UTC",
});

/** "20 Feb" */
export function formatDay(iso: string): string {
  return DAY.format(new Date(iso));
}

/** "4:47pm" */
export function formatTime(iso: string): string {
  return TIME.format(new Date(iso)).replace(/\s/g, "").toLowerCase();
}

/** "Monday" */
export function formatWeekday(iso: string): string {
  return WEEKDAY.format(new Date(iso));
}

/**
 * "13:31" — 24-hour, for the time rail.
 *
 * Distinct from formatTime on purpose. Prose says "4:47pm" because that is how
 * a person says it; the rail is a column of stamps that has to align on the
 * colon and stay four digits wide, and "4:47pm" does neither.
 */
export function formatClock(iso: string): string {
  return CLOCK.format(new Date(iso));
}

/**
 * "₹72,00,000" — whole rupees, Indian digit grouping; never any paise.
 *
 * `en-IN` groups the last three digits and then in pairs, which is what makes
 * a figure read as lakhs and crores to the person it is for. A rupee amount
 * set in Western grouping — ₹7,200,000 — is legible but reads as a foreign
 * document, which is the whole reason this exists as its own function rather
 * than a locale switch on the old one.
 */
export function formatMoney(amount: number): string {
  return `₹${amount.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
}

/**
 * "₹11.2Cr" · "₹72L" — for a header sum only.
 *
 * Lakh and crore rather than K and M, because those are the units the figure
 * is actually spoken in. Everywhere a figure is something a rep has to
 * reconcile against her own arithmetic — a deal amount, a payout — it stays
 * exact and grouped.
 */
export function formatMoneyCompact(amount: number): string {
  const CRORE = 1_00_00_000;
  const LAKH = 1_00_000;
  if (amount >= CRORE) {
    const cr = amount / CRORE;
    /* Two significant places below ten crore, one above — "₹11.2Cr" and
       "₹1.12Cr" are both four characters of number, which is the width the
       masthead strip is built for. */
    return `₹${cr >= 10 ? cr.toFixed(1) : cr.toFixed(2)}Cr`;
  }
  if (amount >= LAKH) return `₹${Math.round(amount / LAKH)}L`;
  return `₹${amount.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
}

/** "41 min" */
export function formatDuration(minutes: number): string {
  return `${minutes} min`;
}

/**
 * "five and a half hours" — an approximate span, spelled out.
 *
 * Spelled rather than numeric because it sits in a prose line making an
 * argument, not in a column being scanned. "About 5.5 hours" reads like a
 * metric; "about five and a half hours" reads like a person telling you
 * something. Falls back to the numeral past twelve, where words stop helping.
 */
const WORDS = [
  "zero", "one", "two", "three", "four", "five", "six",
  "seven", "eight", "nine", "ten", "eleven", "twelve",
];

export function formatHoursApprox(hours: number): string {
  const whole = Math.floor(hours);
  const half = hours - whole >= 0.5;
  if (whole > 12) return `${hours} hours`;
  const word = WORDS[whole];
  if (!half) return `${word} ${whole === 1 ? "hour" : "hours"}`;
  return whole === 0 ? "half an hour" : `${word} and a half hours`;
}

/** "104%" */
export function formatPercent(fraction: number): string {
  return `${Math.round(fraction * 100)}%`;
}

/** Whole days from `from` to `to`. Negative if `to` is earlier. */
export function daysBetween(from: string, to: string): number {
  const ms = Date.UTC(
    new Date(to).getUTCFullYear(),
    new Date(to).getUTCMonth(),
    new Date(to).getUTCDate()
  ) -
    Date.UTC(
      new Date(from).getUTCFullYear(),
      new Date(from).getUTCMonth(),
      new Date(from).getUTCDate()
    );
  return Math.round(ms / 86_400_000);
}

/**
 * "11d" — elapsed days, for the pipeline's Last touch column.
 *
 * Compact on purpose. It sits in a table column that has to be scannable down
 * nineteen rows, and "11 days ago" repeated nineteen times is a paragraph
 * where a figure is wanted.
 */
export function formatDayCount(days: number): string {
  return `${days}d`;
}

/**
 * "48 hours" · "5 days" — an escalation window, in its natural unit.
 *
 * Under two days the unit is hours, because "2 days" and "48 hours" are the
 * same span and only one of them sounds like today's problem.
 */
export function formatWindow(hours: number): string {
  return hours < 48 ? `${hours} hours` : `${Math.round(hours / 24)} days`;
}

/**
 * "36 hours remaining" · "2 days remaining" — time left, in its natural unit.
 *
 * Hour-granularity matters now that windows are tiered: a 48-hour window
 * rendered as "2 days remaining" throws away the whole point of it being 48
 * hours. Days once there is more than a day and a half left.
 */
export function formatRemaining(now: string, deadline: string): string {
  const ms = new Date(deadline).getTime() - new Date(now).getTime();
  if (ms <= 0) return "Overdue";
  const hours = Math.round(ms / 3_600_000);
  if (hours < 36) return hours <= 1 ? "1 hour remaining" : `${hours} hours remaining`;
  const days = Math.round(hours / 24);
  return days === 1 ? "1 day remaining" : `${days} days remaining`;
}

/** "25 Feb 13:31" — a deadline with its hour, for a tiered window. */
export function formatMoment(iso: string): string {
  return `${formatDay(iso)} ${CLOCK.format(new Date(iso))}`;
}

/**
 * "4 days remaining" — the countdown on a rep-handled signal.
 *
 * Derived rather than stored, so it can never go stale in a fixture string.
 */
export function daysRemaining(now: string, deadline: string): string {
  const days = daysBetween(now, deadline);
  if (days < 0) return "Overdue";
  if (days === 0) return "Resolves today";
  if (days === 1) return "1 day remaining";
  return `${days} days remaining`;
}
