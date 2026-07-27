/**
 * The rep's two jobs.
 *
 * "What do I do today" and "what did this thing do for me" are genuinely
 * different tasks, and they were stacked on one page that ran to three screens
 * with the review panel open. Splitting them fixes the scroll.
 *
 * WHAT IS DELIBERATELY NOT SPLIT: "Needs you" from "Everything else". Three of
 * nineteen needing attention IS the argument of the pipeline screen — a product
 * willing to say most of your book is fine earns the right to be believed about
 * the one deal it says isn't. Tab those apart and you have built an alarm list,
 * which is the dashboard this product exists to argue against.
 */

const TABS = [
  { path: "/rep/pipeline", label: "Pipeline" },
  { path: "/rep/week", label: "This week" },
];

export default function RepTabs({ route }: { route: string }) {
  return (
    <nav className="reptabs" aria-label="View">
      {TABS.map((tab) => (
        <a
          key={tab.path}
          href={`#${tab.path}`}
          className="reptab"
          aria-current={route.startsWith(tab.path) ? "page" : undefined}
        >
          {tab.label}
        </a>
      ))}
    </nav>
  );
}
