import {
  DANIEL,
  TEAM_FORECAST,
  getAccountForDeal,
  getDealById,
  getManagerQueue,
  getTeamForManager,
  getTeamFieldCompleteness,
} from "../data";
import { formatMoney, formatPercent } from "../lib/format";

/**
 * The manager's team.
 *
 * THE FRAMING DECISION, because it is the whole screen: this is not a
 * leaderboard. Everstage already sells the leaderboard and it lives in
 * Incentives. This answers one question — which of my people have something I
 * should get into this week.
 *
 * So reps are ordered by whether they need Rohit, never by attainment.
 * Attainment appears because it is context for the conversation he is about to
 * have; it is monospace, secondary, unranked, uncoloured, and nowhere near a
 * trophy. Sorting eight people by a percentage is a different product with a
 * different effect on how they behave.
 *
 * A count would not be enough either. "3 items" tells him nothing he can act
 * on before nine o'clock, so each row names the deal and gives the one-line
 * reason.
 */

export default function ManagerTeam({
  onOpenRep,
  onOpenDeal,
}: {
  onOpenRep: (repId: string) => void;
  onOpenDeal: (dealId: string) => void;
}) {
  const reps = getTeamForManager(DANIEL.id);
  const queue = getManagerQueue(DANIEL.id);

  const itemsFor = (repId: string) =>
    queue.filter((item) => getDealById(item.dealId)?.ownerId === repId);

  const ordered = [...reps].sort((a, b) => {
    const diff = itemsFor(b.id).length - itemsFor(a.id).length;
    return diff !== 0 ? diff : a.name.localeCompare(b.name);
  });

  const flagged = queue.length;
  const completeness = getTeamFieldCompleteness(DANIEL.repIds);

  return (
    <main className="team">
      <header className="band">
        <div className="band__inner">
          <h1 className="t-display">{reps.length} reps</h1>
          <span className="band__meta">{flagged} deals need you this week</span>
          <p className="band__sub">
            Carrying {formatMoney(TEAM_FORECAST.currentForecast)} against{" "}
            {formatMoney(TEAM_FORECAST.quota)}.
          </p>
        </div>
      </header>

      {/*
        REMOVED IN PHASE 37: a paragraph explaining that this view is one
        first-line manager's and that there is deliberately no VP roll-up above
        it. It was the clearest example of the product arguing its own design
        inside its own chrome — a manager opening his team screen does not need
        to be told why the screen stops where it does. The reasoning is in this
        file's header comment, which is where it belongs.
      */}
      <div className="fields">
        <h2 className="fields__label">What the team's records look like now</h2>
        <dl className="fields__list">
          {completeness.map((row) => (
            <div key={row.field} className="fields__row">
              <dt className="fields__name">{row.label}</dt>
              <dd className="fields__now">
                {row.filledNow} of {row.total}
              </dd>
              <dd className="fields__was">was {row.filledBefore}</dd>
            </div>
          ))}
        </dl>
        <p className="fields__note">
          Six weeks ago most of these deals could not be described without
          asking the rep.
        </p>
      </div>

      <div className="team__head">
        <span>Rep</span>
        <span>This week</span>
        <span style={{ textAlign: "right" }}>Attainment</span>
        <span style={{ textAlign: "right" }}>Open</span>
      </div>

      {ordered.map((rep) => {
        const items = itemsFor(rep.id);
        return (
          <div key={rep.id} className="team__row">
            <button
              type="button"
              className="team__name team__name--button"
              onClick={() => onOpenRep(rep.id)}
            >
              {rep.name}
            </button>
            <span className="team__figure">{formatPercent(rep.attainment)}</span>
            <span className="team__figure">{rep.openDealCount}</span>

            {items.length === 0 ? (
              <p className="team__nothing">Nothing this week.</p>
            ) : (
              <div className="team__items">
                {items.map((item) => (
                  <button
                    key={item.signalId}
                    type="button"
                    className="team__item"
                    onClick={() => onOpenDeal(item.dealId)}
                  >
                    <span className="team__item-deal">
                      {getAccountForDeal(item.dealId)?.name}
                    </span>{" "}
                    <span className="team__item-reason">
                      — {item.whatHappened}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </main>
  );
}
