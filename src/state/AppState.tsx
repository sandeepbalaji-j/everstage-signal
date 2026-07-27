import { createContext, useContext, useMemo, useReducer } from "react";
import type { ReactNode } from "react";
import {
  ALL_SIGNALS_SEED,
  NOW,
  SEEDED_DISCLOSURES,
  SIGNAL_LEDGER,
  getDealById,
} from "../data";
import type { Disclosure, DisclosureChoice, DismissalReason, Signal } from "../data";

/**
 * The prototype's live state.
 *
 * This exists because a click-through of six screens that each render fixtures
 * is a slide deck, not a prototype. The product's whole claim is that the rep
 * controls the FORM and TIMING of escalation but not WHETHER it escalates — and
 * that claim is only worth anything if you can watch it happen. So:
 *
 *   - What Priya chooses on the disclosure screen changes what Rohit sees.
 *   - A rep_handling window that has already run out reads as an escalation the
 *     rep did not perform. There is no control that fast-forwards time: the
 *     dates are real and NOW is fixed, so Sundaram shows four days remaining
 *     while Narmada — taken on twelve days ago — is already escalated. A
 *     button that manufactured that effect would tell a reviewer the timer is
 *     a prop.
 *   - Dismissing a signal removes it from her list and moves the trust ledger.
 *   - Sending the draft, editing a CRM write, and accepting a change all stick.
 *
 * Everything is in memory. Reloading resets to 20 February, which is the point
 * at which the story starts.
 */

export type EmailStatus = "draft" | "sent";

type State = {
  /** Keyed by signal id. Overrides whatever the fixture seeded. */
  disclosures: Record<string, Disclosure>;
  dismissed: Record<string, { reason: DismissalReason; note: string }>;
  emailStatus: EmailStatus;
  /** Keyed by write id — the rep's edits to what the product wrote. */
  crmEdits: Record<string, string>;
  /** Writes the rep has explicitly accepted. */
  crmAccepted: Record<string, boolean>;
  /** Queue rows the manager has pushed to next week. */
  queueDismissed: Record<string, boolean>;
};

type Action =
  | { type: "disclose"; signalId: string; disclosure: Disclosure }
  | { type: "dismiss"; signalId: string; reason: DismissalReason; note: string }
  | { type: "sendEmail" }
  | { type: "editWrite"; writeId: string; value: string }
  | { type: "acceptWrite"; writeId: string }
  | { type: "dismissQueueRow"; signalId: string };

const initial: State = {
  // The manager's queue is populated before anyone clicks anything. The
  // disclosure screen overwrites whatever is here.
  disclosures: { ...SEEDED_DISCLOSURES },
  dismissed: {},
  emailStatus: "draft",
  crmEdits: {},
  crmAccepted: {},
  queueDismissed: {},
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "disclose":
      return {
        ...state,
        disclosures: { ...state.disclosures, [action.signalId]: action.disclosure },
      };
    case "dismiss":
      return {
        ...state,
        dismissed: {
          ...state.dismissed,
          [action.signalId]: { reason: action.reason, note: action.note },
        },
      };
    case "sendEmail":
      return { ...state, emailStatus: "sent" };
    case "editWrite":
      return {
        ...state,
        crmEdits: { ...state.crmEdits, [action.writeId]: action.value },
      };
    case "acceptWrite":
      return {
        ...state,
        crmAccepted: { ...state.crmAccepted, [action.writeId]: true },
      };
    case "dismissQueueRow":
      return {
        ...state,
        queueDismissed: { ...state.queueDismissed, [action.signalId]: true },
      };
  }
}

type Store = {
  state: State;
  dispatch: React.Dispatch<Action>;
  /** The signal as it stands now: fixture, plus the rep's choice, plus time. */
  resolveSignal: (signal: Signal) => Signal;
  /** Signals on a deal that the rep has not dismissed. */
  liveSignalsFor: (dealId: string, asOf?: string) => Signal[];
  ledger: { shown: number; confirmedUseful: number; dismissed: number };
  writeValue: (writeId: string, fallback: string) => string;
};

const Ctx = createContext<Store | null>(null);

/**
 * The whole mechanism, in one function.
 *
 * A `rep_handling` disclosure whose deadline has passed becomes an escalation —
 * it moves to the top of the manager's queue, his line changes, and the rep did
 * nothing. That is "it travels either way", implemented rather than asserted.
 */
function applyTime(disclosure: Disclosure, now: string): Disclosure {
  if (disclosure.choice !== "rep_handling" || !disclosure.escalatesOn) {
    return disclosure;
  }
  /* Instants, not calendar days. A 48-hour window that expires at 13:31 has
     not expired at 09:00 the same day, and a day-granularity comparison would
     say it had. */
  if (new Date(disclosure.escalatesOn).getTime() > new Date(now).getTime()) {
    return disclosure;
  }

  return {
    ...disclosure,
    choice: "escalated",
    managerSees: "Escalated automatically — the window ran out.",
  };
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initial);

  const value = useMemo<Store>(() => {
    const resolveSignal = (signal: Signal): Signal => {
      const chosen = state.disclosures[signal.id] ?? signal.disclosure;
      const dismissal = state.dismissed[signal.id];

      if (dismissal) {
        return {
          ...signal,
          status: "dismissed",
          disclosure: {
            choice: "dismissed",
            chosenAt: NOW,
            chosenById: getDealById(signal.dealId)?.ownerId ?? "",
            escalatesOn: null,
            forecastHeldUntil: null,
            openedByManagerAt: null,
            managerSees: "Dismissed by the rep.",
            dismissalReason: dismissal.reason,
            dismissalNote: dismissal.note,
          },
        };
      }

      if (!chosen) return signal;
      const timed = applyTime(chosen, NOW);
      return { ...signal, status: timed.choice, disclosure: timed };
    };

    return {
      state,
      dispatch,
      resolveSignal,
      liveSignalsFor: (dealId, asOf) =>
        ALL_SIGNALS_SEED.filter(
          (s) =>
            s.dealId === dealId &&
            !state.dismissed[s.id] &&
            (asOf === undefined || s.detectedAt <= asOf)
        )
          .map(resolveSignal)
          .sort((a, b) => b.detectedAt.localeCompare(a.detectedAt)),
      ledger: {
        shown: SIGNAL_LEDGER.shown,
        confirmedUseful: SIGNAL_LEDGER.confirmedUseful,
        dismissed:
          SIGNAL_LEDGER.shown -
          SIGNAL_LEDGER.confirmedUseful +
          Object.keys(state.dismissed).length,
      },
      writeValue: (writeId, fallback) => state.crmEdits[writeId] ?? fallback,
    };
  }, [state]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp(): Store {
  const store = useContext(Ctx);
  if (!store) throw new Error("useApp outside AppStateProvider");
  return store;
}

export type { DisclosureChoice };
