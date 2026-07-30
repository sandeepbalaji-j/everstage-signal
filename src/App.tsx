import { useCallback, useEffect, useRef, useState } from "react";
import AppShell from "./components/AppShell";
import type { Persona } from "./components/AppShell";
import Gallery from "./routes/Gallery";
import TourBar from "./components/TourBar";
import TourIntro from "./components/TourIntro";
import { TOUR } from "./data/tour";
import Tokens from "./routes/Tokens";
import Comparison from "./screens/Comparison";
import DealView from "./screens/DealView";
import DisclosureControl from "./screens/DisclosureControl";
import { getCallById, getSignalsForCall } from "./data";
import ManagerQueue from "./screens/ManagerQueue";
import ManagerTeam from "./screens/ManagerTeam";
import RepCapture from "./screens/RepCapture";
import RepPipeline from "./screens/RepPipeline";
import RepWeek from "./screens/RepWeek";
import ManagerDeal from "./screens/ManagerDeal";
import SignalCorrection from "./screens/SignalCorrection";
import FollowUp from "./screens/FollowUp";
import ColdStart from "./screens/ColdStart";

/**
 * Routing.
 *
 * Addresses, not slides. Every screen is reachable by id, so a reviewer can
 * wander off the guided path onto a deal nobody staged and find the mechanism
 * still holds. That is the whole point of parameterising the screens:
 *
 *   #/rep/pipeline
 *   #/rep/call/:callId
 *   #/rep/followup/:callId
 *   #/rep/coldstart
 *   #/rep/signal/:signalId/decide
 *   #/rep/deal/:dealId
 *   #/manager/deal/:dealId
 *   #/rep/signal/:signalId/correct
 *   #/manager/queue
 *   #/manager/team
 *   #/compare
 *   #/tokens
 *
 * Still hand-rolled — segment parsing is a split, and a routing library would
 * be a dependency for that.
 */

type Route =
  | { name: "rep-pipeline" }
  | { name: "rep-week" }
  | { name: "rep-call"; callId: string }
  | { name: "rep-followup"; callId: string }
  | { name: "rep-coldstart" }
  | { name: "rep-decide"; signalId: string }
  | { name: "rep-deal"; dealId: string }
  | { name: "rep-correct"; signalId: string }
  | { name: "manager-queue" }
  | { name: "manager-team" }
  | { name: "manager-deal"; dealId: string }
  | { name: "compare" }
  | { name: "tokens" }
  | { name: "unknown" };

function parse(hash: string): Route {
  const s = hash.replace(/^#/, "").split("/").filter(Boolean);

  if (s[0] === "tokens") return { name: "tokens" };
  if (s[0] === "compare") return { name: "compare" };

  if (s[0] === "manager") {
    if (s[1] === "deal" && s[2]) return { name: "manager-deal", dealId: s[2] };
    return s[1] === "team" ? { name: "manager-team" } : { name: "manager-queue" };
  }

  if (s[0] === "rep") {
    if (s[1] === "week") return { name: "rep-week" };
    if (s[1] === "coldstart") return { name: "rep-coldstart" };
    if (s[1] === "call" && s[2]) return { name: "rep-call", callId: s[2] };
    if (s[1] === "followup" && s[2])
      return { name: "rep-followup", callId: s[2] };
    if (s[1] === "deal" && s[2]) return { name: "rep-deal", dealId: s[2] };
    if (s[1] === "signal" && s[2]) {
      return s[3] === "correct"
        ? { name: "rep-correct", signalId: s[2] }
        : { name: "rep-decide", signalId: s[2] };
    }
    return { name: "rep-pipeline" };
  }

  return { name: "unknown" };
}

/** Which persona owns a route. The URL is the truth; the shell follows it. */
function personaFor(route: Route): Persona {
  return route.name.startsWith("manager") ? "daniel" : "priya";
}

/**
 * The seven tour steps, their labels and their narration now live in
 * `src/data/tour.ts` — prose does not live in JSX, which is the rule every other
 * screen in this build already follows.
 */

/** Where a reviewer lands when they are not being walked anywhere. */
const HOME = "/rep/pipeline";

function useHash(): string {
  const [hash, setHash] = useState(() => window.location.hash || "#/");
  useEffect(() => {
    const on = () => setHash(window.location.hash || "#/");
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return hash;
}

function go(path: string) {
  window.location.hash = `#${path}`;
}

export default function App() {
  const hash = useHash();
  const route = parse(hash);
  const [presenting, setPresenting] = useState(false);
  /*
   * The tour is offered, not imposed. It is genuinely useful for presenting and
   * it cannot be the app: when it is off there is no step counter anywhere and
   * the arrow keys do nothing, because a browsable product has no "next slide".
   */
  const [touring, setTouring] = useState(false);

  /*
   * THE OPENING CARD, and the condition on it is the whole of the decision.
   *
   * The tour was previously reachable only from an underlined link in the
   * sidebar foot, which meant the seven screens were almost always met in
   * whatever order a reviewer happened to click — and the order is the argument.
   * So the choice is now put in front of them once, on arrival.
   *
   * It is gated on the hash the page LOADED with, read once, rather than on the
   * live hash. A deep link is somebody stating where they are going: the deck
   * links, a pasted `#/manager/queue`, a screenshot run. Opening a modal in
   * front of any of those would be the presentation layer overriding an explicit
   * instruction, which is exactly the failure the tour is supposed to avoid.
   */
  const [intro, setIntro] = useState(
    () => !window.location.hash.replace(/^#\/?/, "")
  );

  const path = hash.replace(/^#/, "");
  const tourIndex = TOUR.findIndex((s) => s.path === path);

  /*
   * Stepping off the tour path leaves the tour, and leaves you where you are.
   *
   * The ref is load-bearing: starting the tour sets `touring` before the hash
   * has finished changing, so without it this guard fires during the tour's own
   * opening navigation and closes it immediately. Only exit once we have
   * actually been on the path.
   */
  const wasOnPath = useRef(false);
  useEffect(() => {
    if (!touring) {
      wasOnPath.current = false;
      return;
    }
    if (tourIndex >= 0) wasOnPath.current = true;
    else if (wasOnPath.current) setTouring(false);
  }, [touring, tourIndex]);

  const switchPersona = useCallback((persona: Persona) => {
    go(persona === "daniel" ? "/manager/queue" : "/rep/pipeline");
  }, []);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA)$/.test(target.tagName)) return;

      /* While the opening card is up it owns the keyboard — Escape resolves it
         to "explore on your own" (TourIntro handles that), and stepping keys
         would be stepping a tour that has not started. */
      if (intro) return;

      if (event.key === "p" || event.key === "P") {
        setPresenting((on) => !on);
        return;
      }
      if (event.key === "Escape") {
        setTouring(false);
        return;
      }
      if (!touring || tourIndex < 0) return;
      if (event.key === "ArrowRight" && tourIndex < TOUR.length - 1) {
        go(TOUR[tourIndex + 1]!.path);
      }
      if (event.key === "ArrowLeft" && tourIndex > 0) {
        go(TOUR[tourIndex - 1]!.path);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [intro, tourIndex, touring]);

  /*
   * An address nobody recognises resolves to the pipeline, not to the tour's
   * first step. It used to land on the tour path without starting the tour,
   * which put a reviewer on Priya's phone at 4:47 on a Friday with no counter
   * and no way of knowing why. The pipeline is where a rep's day starts and it
   * is the honest answer to "no particular address".
   */
  useEffect(() => {
    if (route.name === "unknown") go(HOME);
  }, [route.name]);

  const startTour = useCallback(() => {
    setIntro(false);
    setTouring(true);
    go(TOUR[0]!.path);
  }, []);

  /* Leaving the tour hands the product back rather than stranding the viewer on
     whichever step they quit — except mid-tour, where Exit is "stop narrating",
     not "take me somewhere". Only the finish walks them home. */
  const endTour = useCallback((home: boolean) => {
    setTouring(false);
    if (home) go(HOME);
  }, []);

  if (route.name === "tokens") {
    return (
      <>
        <Tokens />
        <Gallery />
      </>
    );
  }

  const screen = (() => {
    switch (route.name) {
      case "rep-call":
        return (
          <div className="shell__centered">
            <RepCapture
              callId={route.callId}
              onDecide={(signalId) => go(`/rep/signal/${signalId}/decide`)}
            />
          </div>
        );
      case "rep-followup":
        return (
          <FollowUp
            callId={route.callId}
            onNext={() => {
              const signal = getSignalsForCall(route.callId)[0];
              go(
                signal
                  ? `/rep/signal/${signal.id}/decide`
                  : `/rep/deal/${getCallById(route.callId)?.dealId ?? ""}`
              );
            }}
          />
        );
      case "rep-decide":
        return (
          <DisclosureControl
            signalId={route.signalId}
            onConfirm={(dealId) => go(`/rep/deal/${dealId}`)}
          />
        );
      /*
       * THE "NEXT SCREEN" BUTTONS ARE GONE, and with them the last of the
       * slideshow. Three screens ended with a secondary button on the ground
       * that walked the reviewer to whichever screen came next in the story —
       * "See what Rohit gets", "See the same nine weeks, twice", "Switch back
       * to Priya, when it gets one wrong". They were Phase 12's answer to dead
       * ends, and they were a narrator's voice inside the product: a rep
       * looking at her own deal is not offered a link to her manager's queue.
       *
       * The guided tour is the thing that walks somebody through the story,
       * and it has its own Back and Next. Turn it off and the addresses are
       * still all there.
       */
      case "rep-deal":
        return <DealView dealId={route.dealId} />;
      case "rep-correct":
        return <SignalCorrection signalId={route.signalId} />;
      case "manager-queue":
        return <ManagerQueue />;
      case "manager-deal":
        return <ManagerDeal dealId={route.dealId} />;
      case "manager-team":
        return (
          <ManagerTeam
            onOpenRep={() => go("/manager/queue")}
            /* Manager persona, manager screen. The rep deal view is not
               reachable from anywhere under this persona. */
            onOpenDeal={(dealId) => go(`/manager/deal/${dealId}`)}
          />
        );
      case "rep-week":
        return <RepWeek route={path} />;
      case "rep-coldstart":
        return <ColdStart />;
      case "compare":
        return <Comparison />;
      default:
        return (
          <RepPipeline
            route={path}
            onOpenDeal={(dealId) => go(`/rep/deal/${dealId}`)}
            onOpenSignal={(signalId) => go(`/rep/signal/${signalId}/decide`)}
          />
        );
    }
  })();

  return (
    <>
      <AppShell
        persona={personaFor(route)}
        onPersona={switchPersona}
        presenting={presenting}
        onTogglePresenting={() => setPresenting((on) => !on)}
        route={path}
        onStartTour={startTour}
        tour={
          touring && tourIndex >= 0 && !presenting ? (
            <TourBar
              index={tourIndex}
              onGo={go}
              onExit={() => endTour(false)}
              onFinish={() => endTour(true)}
            />
          ) : null
        }
      >
        {/* Keyed on the path so page-entry motion replays on navigation. */}
        <div key={path} className="screen-enter">
          {screen}
        </div>
      </AppShell>

      {/* Outside the shell deliberately. `position: fixed` resolves against the
          nearest transformed ancestor, and the screen wrapper animates on every
          navigation — an overlay rendered inside it would be pinned to a box
          that moves. */}
      {intro && !presenting ? (
        <TourIntro onStart={startTour} onSkip={() => setIntro(false)} />
      ) : null}
    </>
  );
}
