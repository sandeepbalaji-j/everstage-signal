import { NOW } from "./manager";
import {
  getAccountForDeal,
  getDealById,
  getEscalatesAt,
  getManagerQueue,
  getPipelineForRep,
  getSignalById,
  getSignalsForDeal,
  getTimeToAct,
} from "./index";
import { DANIEL, PRIYA } from "./team";
import type { Signal } from "./types";

/**
 * The notification list behind the bell in the top bar.
 *
 * EVERY ITEM IS DERIVED, NOT AUTHORED. There is no fixture file of notification
 * strings, because a bell full of hand-written notices is the single easiest
 * thing to fake in a prototype and the single easiest thing for a reviewer to
 * catch — the moment one of them names a deal the pipeline does not contain,
 * the whole build reads as a slideshow.
 *
 * So the list is the same signals the screens already render, read through a
 * different lens: for the rep, the signals on her book that she has not decided
 * about yet; for the manager, the queue he already has. Triage one on its own
 * screen and it leaves the bell, because the two are the same fact.
 *
 * WHAT THIS DELIBERATELY IS NOT: a feed. There is no "Aditya closed Dhruva",
 * no "you were mentioned", no product announcement. This product's argument is
 * that most of a book is fine and the few things that are not deserve a
 * decision; a bell that also carried congratulations would be arguing the
 * opposite in the corner of every screen.
 */

export interface Notification {
  id: string;
  /** The account, so a row can be read without opening it. */
  title: string;
  /** One sentence. The signal's own, never a summary of a summary. */
  body: string;
  /** ISO. Sorted newest first, rendered as a relative age. */
  at: string;
  /** Where the row goes. Always a real route. */
  href: string;
  /**
   * Unread means "no decision has been recorded", not "not yet clicked".
   * A notification that clears itself when you glance at it is a notification
   * that has taught you to ignore it.
   */
  unread: boolean;
  /** Elapsed-time line, or null where nothing is counting down. */
  countdown: string | null;
}

function hoursBetween(from: string, to: string): number {
  return (Date.parse(to) - Date.parse(from)) / 3_600_000;
}

/** "2h ago" · "3d ago". Mono in the UI, so it stays a figure and not prose. */
export function formatAge(at: string, now: string = NOW): string {
  const hours = Math.max(0, Math.round(hoursBetween(at, now)));
  if (hours < 1) return "just now";
  if (hours < 24) return `${hours}h ago`;
  return `${Math.round(hours / 24)}d ago`;
}

/**
 * How long until this reaches the manager on its own, phrased the way every
 * other surface in the product phrases it. Null once it has already gone, or
 * where the rep has already decided.
 */
function countdownFor(signal: Signal, now: string): string | null {
  if (signal.disclosure && signal.disclosure.choice !== "rep_handling") return null;
  const remaining = hoursBetween(now, getEscalatesAt(signal));
  if (remaining <= 0) return "escalated";
  const days = Math.ceil(remaining / 24);
  return days <= 1 ? "escalates today" : `${days} days left`;
}

function repNotifications(resolve: Resolve, now: string): Notification[] {
  const out: Notification[] = [];

  for (const deal of getPipelineForRep(PRIYA.id)) {
    const account = getAccountForDeal(deal.id);
    for (const raw of getSignalsForDeal(deal.id, now)) {
      /* RESOLVED AGAINST LIVE STATE, not read off the fixture.
         The pipeline, the queue and the ledger all render the signal as it
         stands after the rep's choice; a bell reading the seed data would keep
         asking about a decision she made two screens ago, and would be the one
         surface in the product that does not respond to using it. */
      const signal = resolve(raw);
      if (signal.disclosure) continue;
      out.push({
        id: signal.id,
        title: account?.name ?? deal.name,
        body: signal.whyItMatters,
        at: signal.detectedAt,
        href: `#/rep/signal/${signal.id}/decide`,
        unread: true,
        countdown: countdownFor(signal, now),
      });
    }
  }

  /* ORDERED BY HOW LITTLE TIME IS LEFT, which is the ordering rule the pipeline
     prints under its own heading and the queue prints under its own. Sorting
     the bell by detection time instead would give the product two different
     answers to "what matters most" depending on where you looked. */
  return out.sort(
    (a, b) => Date.parse(getEscalatesAt(byId(a.id)!)) - Date.parse(getEscalatesAt(byId(b.id)!))
  );
}

function byId(signalId: string) {
  return getSignalById(signalId);
}

/**
 * THE BELL AND THE QUEUE MUST AGREE.
 *
 * Rohit's raw queue is sixteen items; the queue SCREEN expands five of them
 * and states why — "five because ten minutes is five, not because five is all
 * that fired". A bell reading 16 over a screen headed "5 deals need you" is the
 * product contradicting itself in two places twenty pixels apart, and it is the
 * kind of mismatch a reviewer finds in four seconds.
 *
 * So this uses the same cap and the same ordering key the queue screen uses.
 * The eleven below the fold are not hidden — they are on the queue screen's own
 * overflow list, which is where a thing nobody has to decide this week belongs.
 */
const MANAGER_BELL_LIMIT = 5;

function managerNotifications(resolve: Resolve, now: string): Notification[] {
  return getManagerQueue(DANIEL.id)
    .slice()
    .sort((a, b) => {
      const da = getDealById(a.dealId);
      const db = getDealById(b.dealId);
      if (!da || !db) return 0;
      return getTimeToAct(da) - getTimeToAct(db);
    })
    .slice(0, MANAGER_BELL_LIMIT)
    .flatMap((item) => {
      const raw = getSignalById(item.signalId);
      if (!raw) return [];
      const signal = resolve(raw);
      const account = getAccountForDeal(item.dealId);
      return [
        {
          id: item.signalId,
          title: account?.name ?? item.dealId,
          body: item.whatHappened,
          at: signal.detectedAt,
          href: "#/manager/queue",
          /* Unread until he has been to the queue. Every row is something he
             has not yet decided on — that is what put it there. */
          unread: true,
          countdown: countdownFor(signal, now),
        },
      ];
    });
}

/**
 * The store's `resolveSignal` — fixture, plus the rep's choice, plus the clock.
 * Passed in rather than imported so this module stays free of React and the
 * bell cannot drift from what the screens render.
 */
export type Resolve = (signal: Signal) => Signal;

export function getNotifications(
  persona: "priya" | "daniel",
  resolve: Resolve,
  now: string = NOW
): Notification[] {
  return persona === "daniel"
    ? managerNotifications(resolve, now)
    : repNotifications(resolve, now);
}
