
/**
 * WEEK ONE — #/rep/coldstart
 *
 * Every other screen in this build is set on 20–23 February, with nine weeks
 * of calls behind it and a trust ledger reading 24 shown, 21 useful. That is
 * the product after it has earned something, and it is the easy case.
 *
 * This is the hard one. No call history, nothing written, no ledger, and a rep
 * who has been told by three previous vendors that the CRM would fill itself
 * in. What the product does in this state is the whole of assumption four —
 * a rep will tolerate visibility she controls — because there is nothing here
 * to trade on except behaviour.
 *
 * THE ONE DESIGN DECISION: it reads before it writes, and the first thing it
 * writes is a thing she can check in ten seconds. A product that opens by
 * silently filling in fourteen fields has spent its credibility before anyone
 * has looked at it, and the first wrong field is then unrecoverable.
 *
 * There is no fixture toggle behind this. The state is an absence, and the
 * honest way to render an absence is a screen with nothing on it, not a
 * fixture set with the rows deleted.
 */

/**
 * What it does before it has earned anything, and what it does not.
 *
 * THE ASYMMETRY IS THE POINT. In week one this product reads everything and
 * writes almost nothing. The first list is all reading and showing; the second
 * is the writing it declines to do until it has been checked. A cold start
 * that opened by filling in the record would be asking for trust it has not
 * been given yet, on a record nobody has had a reason to verify.
 */
const WILL = [
  "Read the calls you record and the email already connected to your CRM.",
  "Show you what it heard after a call, before anything is saved anywhere.",
  "Say nothing at all where it is not confident. The held-back list starts empty and stays visible.",
];

const WILL_NOT = [
  "Write to the CRM on its own. It reads this week. The one thing it writes, it writes in front of you.",
  "Flag a risk. It has no baseline yet, and a risk flagged in week one is a guess with a timestamp on it.",
  "Send anything, to anyone, including your manager. There is nothing to escalate and nobody to escalate it to.",
  "Touch stage, forecast category, probability or close date. That does not change in week one or in week fifty.",
];

export default function ColdStart() {
  return (
    <main className="cold">
      <header className="band">
        <div className="band__inner">
          <h1 className="t-display">Week one</h1>
          <p className="band__lede">
            You connected your calendar and your call recording on Monday.
            There is no history, no ledger, and nothing written yet.
          </p>
        </div>
      </header>

      <div className="cold__body">
        <section className="cold__panel">
          <h2 className="t-section">What it does from today</h2>
          <ul className="cold__list">
            {WILL.map((item) => (
              <li key={item} className="cold__item">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="cold__panel">
          <h2 className="t-section">What it will not do yet</h2>
          <ul className="cold__list">
            {WILL_NOT.map((item) => (
              <li key={item} className="cold__item">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="cold__panel cold__panel--wide">
          <h2 className="t-section">The first thing it writes</h2>
          <p className="cold__p">
            After your first recorded call, one field. Next Step, in your own
            words from the call, shown to you before it is saved and editable in
            place. Not fourteen fields, not a summary paragraph, and not a risk.
          </p>
          <p className="cold__p">
            The ledger in the sidebar starts at zero and counts up from real
            use. 
          </p>
        </section>
      </div>
    </main>
  );
}
