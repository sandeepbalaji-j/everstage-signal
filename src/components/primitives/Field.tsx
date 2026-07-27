/**
 * Field — label and value, for dense record display.
 *
 * `mono` is for numbers, dates, and durations only. It is the one deliberate
 * typographic flourish in the product and it does not extend to names, labels,
 * stages, or counts.
 *
 * `previousValue` renders the before → after form the CRM write needs: the old
 * value struck through in secondary grey, so the change shows its working
 * rather than just asserting a new state.
 *
 * An empty field is designed, not blank. Sundaram's Competitor field has been
 * empty for nine weeks and that emptiness is the story — it renders as "Empty",
 * disabled grey, never as a shrug of whitespace.
 */
export default function Field({
  label,
  value,
  previousValue,
  mono = false,
  emptyText = "Empty",
}: {
  label: string;
  value: string;
  previousValue?: string;
  mono?: boolean;
  emptyText?: string;
}) {
  const isEmpty = value.trim() === "";
  const valueClasses = ["field__value", mono ? "field__value--mono" : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="field">
      <span className="field__label">{label}</span>
      <span className={valueClasses}>
        {previousValue !== undefined ? (
          <>
            <span className="field__previous">
              {previousValue.trim() === "" ? emptyText : previousValue}
            </span>
            <span className="field__arrow">→</span>
          </>
        ) : null}
        <span className={isEmpty ? "field__value--empty" : undefined}>
          {isEmpty ? emptyText : value}
        </span>
      </span>
    </div>
  );
}
