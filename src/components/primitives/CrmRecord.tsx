import { useState } from "react";
import {
  CRM_CONFLICT_RULE,
  REFUSED_FIELDS,
  getCrmRecord,
  getDealById,
  getRepById,
} from "../../data";
import { useApp } from "../../state/AppState";
import { formatDay, formatMoney, formatPercent } from "../../lib/format";

/**
 * THE CRM RECORD
 *
 * The opportunity as it stands in the CRM right now — the answer to "what does
 * it actually automate", made pointable instead of asserted.
 *
 * The panel is arranged so the boundary is the first thing you see. The four
 * fields the rep's commission is computed from sit at the top, marked "yours",
 * visually inert, with no control on them anywhere. Everything Signal wrote
 * sits below with the date it was written and, on expansion, the value it
 * replaced. A reviewer should be able to look at this for five seconds and
 * know exactly which half of a Salesforce record this product touches.
 *
 * KEEP AND EDIT ARE REAL. They were rendered as buttons with no handler while
 * the reducer carried `acceptWrite` and `editWrite` that nothing dispatched —
 * which made the panel a screenshot of a mechanism rather than the mechanism.
 * A row now has three states and they are the argument:
 *
 *   pending   Signal wrote it and stamped it. Nobody has looked yet.
 *   kept      the rep read it and confirmed it. The stamp stops saying
 *             "written" and starts saying "kept by you", because after that
 *             point the value is hers rather than the product's.
 *   edited    the rep changed it. The existing "edited by you" mark applies,
 *             the same one the weekly review already uses.
 *
 * None of those states is a colour or a badge. They are the stamp's wording
 * and one quiet caption, which is the same vocabulary the rest of the panel
 * already speaks.
 *
 * `readOnly` is what the manager gets. Same record, same marks, no Edit and no
 * Keep — because they are not his fields to change. It is one prop rather than
 * a second component so the two views cannot drift into disagreeing about what
 * the record says.
 */
export default function CrmRecord({
  dealId,
  readOnly = false,
}: {
  dealId: string;
  readOnly?: boolean;
}) {
  const [expanded, setExpanded] = useState<string | null>(null);
  /** The field currently open for editing, and its uncommitted text. */
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  /* Suggestions the rep has waved away. Local, like the expansion state above
     it — dismissing is a reading decision, not a change to the record. */
  const [dismissed, setDismissed] = useState<string[]>([]);

  const { state, dispatch } = useApp();
  const deal = getDealById(dealId);
  if (!deal) return null;

  const rep = getRepById(deal.ownerId);
  const written = getCrmRecord(dealId);

  /* The four refused fields, with their live values read off the deal. */
  const yours: { key: string; label: string; value: string }[] = [
    { key: "stage", label: "Stage", value: deal.stage.replace("_", " ") },
    {
      key: "forecast_category",
      label: "Forecast",
      value: deal.forecastCategory.replace("_", " "),
    },
    {
      key: "probability",
      label: "Probability",
      value: formatPercent(deal.probability / 100),
    },
    { key: "close_date", label: "Close Date", value: formatDay(deal.closeDate) },
  ];

  function commit(writeId: string) {
    const next = draft.trim();
    if (next) dispatch({ type: "editWrite", writeId, value: next });
    setEditing(null);
  }

  return (
    <div className="crm">
      <p className="crm__title">
        Opportunity · {deal.name.split(":")[0]}
        {readOnly && rep ? <span className="crm__owner">{rep.name}</span> : null}
      </p>

      {/*
        THE RULE, POSITIVE HALF, AT THE TOP.

        It was only stated at the foot of the panel, as a boundary — the things
        Signal will not do. A reviewer scanning downwards met the mechanism
        before they met the rule that governs it. This is the same rule from
        the other end: what it does, what the rep does about it, and what is
        never touched.
      */}
      {/* One line, not four. This used to open with three sentences narrating
          how the panel works — what Signal writes, that you keep or correct it,
          that fields marked yours are never touched — all of which the rows
          underneath already show with their stamps, their marks and their
          controls. What survives is the one thing the rows cannot say for
          themselves: what happens when Signal and a person disagree. */}
      <p className="crm__rule">{CRM_CONFLICT_RULE}</p>

      <div className="crm__rows">
        <div className="crm__row">
          <span className="crm__field">Amount</span>
          <span className="crm__value crm__value--mono">
            {formatMoney(deal.amount)}
          </span>
          <span className="crm__mark">yours</span>
        </div>

        {yours.map((f) => (
          <div key={f.key} className="crm__row crm__row--yours">
            <span className="crm__field">{f.label}</span>
            <span className="crm__value">{f.value}</span>
            {/* No control, ever. Not read-only — untouched. */}
            <span className="crm__mark">yours</span>
          </div>
        ))}

        {/* The rule between the two halves is the product's whole boundary. */}
        <div className="crm__divide" role="presentation" />

        {written.map((f) => {
          const open = expanded === f.field;
          const edit = state.crmEdits[f.writeId];
          const kept = state.crmAccepted[f.writeId] ?? false;
          const edited = f.editedByRep || edit !== undefined;
          /* Keeping a conflict adopts what the call said; keeping an ordinary
             write just confirms what is already there. */
          const value =
            edit ?? (kept && f.suggestion ? f.suggestion.value : f.value);
          const isEditing = editing === f.field;

          return (
            <div key={f.field} className="crm__row">
              <span className="crm__field">{f.label}</span>

              <span className="crm__value">
                {isEditing ? (
                  /* Inline, in place, at the same size as the value it
                     replaces. A dialog here would put the rep's correction
                     somewhere other than where the mistake is. */
                  <input
                    className="crm__input"
                    value={draft}
                    autoFocus
                    aria-label={`${f.label} value`}
                    onChange={(e) => setDraft(e.target.value)}
                    onBlur={() => commit(f.writeId)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") commit(f.writeId);
                      if (e.key === "Escape") setEditing(null);
                    }}
                  />
                ) : (
                  value
                )}

                {/*
                  THE PROVENANCE SITS UNDER THE VALUE IT DESCRIBES.

                  It used to share the right-hand cell with Edit and Keep,
                  which put three unrelated things — a date, a disclosure and
                  two controls — in one nowrap flex row four pixels apart, and
                  made the stamp the most clickable-looking element in a row
                  where it is the least consequential. "Written 19 Feb" is a
                  fact about this value; it belongs beside the value, and the
                  last column belongs to the controls alone.
                */}
                <span className="crm__meta">
                  {/* KEYED ON WHAT THE STAMP SAYS, so that keeping a write
                      remounts it and the confirmation plays. React updates a
                      text node in place otherwise, which is why the row used
                      to change its own provenance between two frames with
                      nothing to say it had. The key is the state, not a
                      counter: it changes exactly when the words do. */}
                  <button
                    key={kept ? "kept" : f.byRep ? "rep" : "signal"}
                    type="button"
                    className="crm__stamp"
                    aria-expanded={open}
                    onClick={() => setExpanded(open ? null : f.field)}
                  >
                    {/* Three authors, three stamps, and the date has to follow
                        the value rather than the row. Keeping a conflict adopts
                        what the call said, so the stamp moves to the call's date
                        — leaving it on the rep's date would credit her with a
                        sentence she did not write. */}
                    {kept
                      ? "kept by you"
                      : f.byRep
                        ? "you wrote this"
                        : "written"}{" "}
                    {formatDay(
                      kept && f.suggestion ? f.suggestion.heardAt : f.writtenAt
                    )}
                  </button>
                  {edited ? (
                    <span className="crm__edited">edited by you</span>
                  ) : null}
                </span>

                {open && f.previousValue !== null ? (
                  <span className="crm__previous">
                    was <span className="crm__struck">{f.previousValue}</span>
                  </span>
                ) : null}
                {open && f.previousValue === null ? (
                  <span className="crm__previous">was empty</span>
                ) : null}

                {/*
                  THE CONFLICT, UNDER THE VALUE AND NOT INSTEAD OF IT.

                  Same shape as the before-and-after this panel already uses
                  for a replaced value — a quiet second line indented under the
                  current one. The difference is that this one has not
                  happened: it is stamped with the call it came from and it
                  waits. Once she keeps it, the suggestion becomes the value
                  and the stamp above says she kept it.
                */}
                {f.suggestion && !kept && !dismissed.includes(f.writeId) ? (
                  <span className="crm__suggestion">
                    <span className="crm__suggestion-head">
                      the{" "}
                      <span className="t-mono">
                        {formatDay(f.suggestion.heardAt)}
                      </span>{" "}
                      call said
                    </span>
                    <span className="crm__suggestion-value">
                      {f.suggestion.value}
                    </span>
                    {readOnly ? null : (
                      <span className="crm__suggestion-actions">
                        <button
                          type="button"
                          className="crm__action"
                          onClick={() =>
                            dispatch({
                              type: "acceptWrite",
                              writeId: f.writeId,
                            })
                          }
                        >
                          Keep this instead
                        </button>
                        <button
                          type="button"
                          className="crm__action"
                          onClick={() =>
                            setDismissed((d) => [...d, f.writeId])
                          }
                        >
                          Dismiss
                        </button>
                      </span>
                    )}
                  </span>
                ) : null}
              </span>

              {/* The last cell is controls and nothing else. On the manager's
                  read-only view it renders nothing at all, and the value takes
                  the width back rather than leaving a column of air. */}
              {readOnly ? null : (
                <span className="crm__written">
                  <button
                    type="button"
                    className="crm__action"
                    onClick={() => {
                      setDraft(value);
                      setEditing(isEditing ? null : f.field);
                    }}
                  >
                    {isEditing ? "Done" : "Edit"}
                  </button>
                  {/* Keep disappears once it has been used. A control that
                      does the same thing twice teaches nothing happened the
                      first time. */}
                  {kept || f.suggestion ? null : (
                    <button
                      type="button"
                      className="crm__action"
                      onClick={() =>
                        dispatch({ type: "acceptWrite", writeId: f.writeId })
                      }
                    >
                      Keep
                    </button>
                  )}
                </span>
              )}
            </div>
          );
        })}
      </div>

      <p className="crm__boundary">
        {REFUSED_FIELDS.map((f) => f.label).join(", ")} are never written by
        Signal, on any deal. Those stay {readOnly ? "the rep's" : "yours"}.
      </p>
    </div>
  );
}
