import type { ReactNode } from "react";

/**
 * Empty state — text only. No illustration, no icon, no apology.
 *
 * Most empty states in this product are good news: nothing needs you today.
 * The copy should say that plainly rather than treating an empty list as a
 * failure to fill something in.
 */
export default function EmptyState({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="empty-state">
      <p className="empty-state__title">{title}</p>
      {children ? <p>{children}</p> : null}
    </div>
  );
}
