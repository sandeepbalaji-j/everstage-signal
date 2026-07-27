import type { ReactNode } from "react";

/**
 * Bottom sheet, for the mobile screen.
 *
 * Drag handle, plain scrim, no backdrop blur. It is positioned absolutely
 * rather than fixed so it sits inside the device frame on desktop rather than
 * escaping to the edges of the browser window.
 *
 * This is one of the two places in the system that carries a shadow, because
 * it genuinely floats above the content behind it.
 */
export default function Sheet({
  open,
  title,
  children,
  onDismiss,
}: {
  open: boolean;
  title?: string;
  children: ReactNode;
  onDismiss?: () => void;
}) {
  if (!open) return null;

  return (
    <>
      <div className="sheet__scrim" onClick={onDismiss} />
      <div className="sheet" role="dialog" aria-label={title}>
        <div className="sheet__handle" />
        {title ? <h2 className="sheet__title">{title}</h2> : null}
        {children}
      </div>
    </>
  );
}
