import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost";

/**
 * One size, plus compact. Three weights.
 *
 * `primary` is the accent's one permitted fill, and a screen gets one of them.
 * If a layout seems to need two, one of them is a `secondary`.
 */
export default function Button({
  variant = "secondary",
  compact = false,
  children,
  className,
  ...rest
}: {
  variant?: ButtonVariant;
  compact?: boolean;
  children: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  const classes = [
    "btn",
    `btn--${variant}`,
    compact ? "btn--compact" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}
