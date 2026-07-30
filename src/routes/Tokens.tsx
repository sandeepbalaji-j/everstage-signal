/**
 * /tokens — the specimen sheet.
 *
 * A development tool, not a screen in the prototype. It exists so the token
 * layer can be inspected in isolation and so drift is visible.
 *
 * Rewritten for Cockpit (Phase 30). Everything on this page reads its value
 * from the live custom property at render time — nothing here is transcribed,
 * which is the only way a specimen sheet stays true.
 */

import type { ReactNode } from "react";

const SPACE_STEPS = [1, 2, 3, 4, 5, 6, 8, 10, 12, 16] as const;

/**
 * The three planes. Chrome is the only dark surface and it is chrome only —
 * no content ever sits on it. Sunken is evidence only, and that exclusivity is
 * what makes a receipt read as a different material from the interface.
 */
const PLANES = [
  {
    token: "--chrome",
    note: "The device staging area and the tour bar. No content ever sits on it.",
    ink: "--chrome-text",
  },
  {
    token: "--paper",
    note: "The panel. Every piece of content sits on one, above the ground.",
    ink: "--ink",
  },
  {
    token: "--sunken",
    note: "Evidence only. A receipt, and nothing else in the system.",
    ink: "--ink",
  },
] as const;

const RULES = [
  {
    token: "--rule-hair",
    note: "Between rows, and between columns inside a group.",
  },
  {
    token: "--rule-column",
    note: "The rail. Stronger, because it runs the full height of a table.",
  },
  {
    token: "--rule-strong",
    note: "The boundary of a table or a section. Where the record starts.",
  },
  {
    token: "--rule-record",
    note: "2px, on the receipt and the timestamp mark. The one motif.",
  },
] as const;

/**
 * Three voices. The display face is a grotesk, so it carries mastheads — the
 * masthead — plus the two verdict figures on the comparison. Record let it
 * style card titles too, which put eight serif elements on one screen and left
 * the masthead with nothing to be bigger than.
 */
const TYPE_SPECIMENS = [
  {
    token: "--text-hero",
    voice: "display · Schibsted Grotesk",
    className: "font-display",
    style: {
      fontSize: "var(--text-hero)",
      lineHeight: "var(--text-hero--line-height)",
      letterSpacing: "var(--text-hero--letter-spacing)",
    },
    sample: "19 deals",
  },
  {
    token: "--text-display",
    voice: "display · masthead",
    className: "font-display",
    style: {
      fontSize: "var(--text-display)",
      lineHeight: "var(--text-display--line-height)",
      letterSpacing: "var(--text-display--letter-spacing)",
    },
    sample: "Sundaram Logistics",
  },
  {
    token: "--text-figure",
    voice: "mono · every figure that is not a verdict",
    className: "font-mono tabular-nums",
    style: {
      fontSize: "var(--text-figure)",
      lineHeight: "var(--text-figure--line-height)",
      letterSpacing: "var(--text-figure--letter-spacing)",
    },
    sample: "$19,080",
  },
  {
    token: "--text-title",
    voice: "ui · Inter 600. This is what a title is.",
    className: "font-sans",
    style: {
      fontSize: "var(--text-title)",
      lineHeight: "var(--text-title--line-height)",
      letterSpacing: "var(--text-title--letter-spacing)",
      fontWeight: "var(--text-title--font-weight)",
    },
    sample: "What happens with this",
  },
  {
    token: "--text-lede",
    voice: "ui · a sentence that carries weight",
    className: "font-sans max-w-[62ch]",
    style: {
      fontSize: "var(--text-lede)",
      lineHeight: "var(--text-lede--line-height)",
      letterSpacing: "var(--text-lede--letter-spacing)",
      fontWeight: 500,
    },
    sample: "Below this confidence, we say nothing rather than guess.",
  },
  {
    token: "--text-body",
    voice: "ui · Inter 400",
    className: "font-sans max-w-[74ch]",
    style: {
      fontSize: "var(--text-body)",
      lineHeight: "var(--text-body--line-height)",
    },
    sample:
      "The competitor came from Shalini Verma, who signs, not from Ravi. Anvaya has never had a real conversation with her.",
  },
  {
    token: "--text-secondary",
    voice: "ui · subordinate prose",
    className: "font-sans max-w-[74ch]",
    style: {
      fontSize: "var(--text-secondary)",
      lineHeight: "var(--text-secondary--line-height)",
    },
    sample: "You choose how this travels. It travels either way.",
  },
  {
    token: "--text-section",
    voice: "ui · 600, uppercase. Section marks.",
    className: "font-sans uppercase",
    style: {
      fontSize: "var(--text-section)",
      letterSpacing: "var(--text-section--letter-spacing)",
      fontWeight: "var(--text-section--font-weight)",
    },
    sample: "What changes because of that",
  },
  {
    token: "--text-mono",
    voice: "mono · anything time-stamped or numeric",
    className: "font-mono tabular-nums",
    style: { fontSize: "var(--text-mono)" },
    sample: "00:31:47 · Sundaram call, 20 Feb · 41 min · $72,000",
  },
] as const;

const METRICS = [
  { token: "--rail-width", note: "The timestamp column, on every screen." },
  { token: "--panel-pad", note: "How far every panel in the system opens from its own edge." },
  { token: "--row-height", note: "A table row, minimum." },
  { token: "--gutter", note: "Sheet margin." },
  { token: "--measure", note: "Content ceiling." },
  { token: "--measure-prose", note: "Reading measure inside the sheet." },
] as const;

/**
 * Relative luminance per WCAG 2.1, so ratios are measured rather than claimed.
 *
 * THE SHORTHAND WAS THE BUG, AND IT MADE EVERY RATIO ON THIS SHEET WRONG.
 * `--paper` is authored `#FFF`, and parsing that as a 24-bit integer gives
 * 4095 — rgb(0, 15, 255), a saturated blue — so ink against paper measured
 * 2.1:1 on a page whose entire claim is that it measures rather than asserts.
 * Expanding the shorthand first is the whole fix; ink reads 17.4:1 after it.
 */
function luminance(hex: string): number {
  const raw = hex.replace("#", "").trim();
  const full =
    raw.length === 3 || raw.length === 4
      ? raw
          .slice(0, 3)
          .split("")
          .map((c) => c + c)
          .join("")
      : raw.slice(0, 6);
  const n = Number.parseInt(full, 16);
  const channels = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrast(a: string, b: string): number {
  const [lighter, darker] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [
    number,
    number,
  ];
  return (lighter + 0.05) / (darker + 0.05);
}

function readToken(name: string): string {
  if (typeof window === "undefined") return "";
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function Section({
  title,
  note,
  children,
}: {
  title: string;
  note: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-16 border-t border-hairline-strong pt-10 first:mt-0 first:border-0 first:pt-0">
      <h2 className="text-section uppercase text-ink-primary">{title}</h2>
      <p className="mt-2 mb-8 max-w-[74ch] text-secondary text-ink-secondary">
        {note}
      </p>
      {children}
    </section>
  );
}

/** Label / value / measured-ratio, the same shape everywhere on this sheet. */
function TokenRow({
  token,
  note,
  swatch,
  ratio,
}: {
  token: string;
  note: string;
  swatch: ReactNode;
  ratio?: string;
}) {
  return (
    <div className="grid grid-cols-[220px_140px_1fr] items-center gap-6 border-t border-hairline py-4 first:border-0">
      <span className="font-mono text-mono text-ink-primary">{token}</span>
      <span className="font-mono text-mono uppercase text-ink-secondary">
        {readToken(token)}
        {ratio ? <span className="block">{ratio}</span> : null}
      </span>
      <span className="flex items-center gap-6">
        {swatch}
        <span className="text-secondary text-ink-secondary">{note}</span>
      </span>
    </div>
  );
}

export default function Tokens() {
  const paper = readToken("--paper");

  return (
    <main className="mx-auto max-w-[1100px] px-8 py-16">
      {/* Raised to the masthead. It was the sixth sentence of the paragraph
          below, which is not where a reviewer who has just landed here from a
          deep link will find it — and a specimen sheet mistaken for a product
          screen makes the product look like it has a settings page nobody
          designed. */}
      <p className="text-caption uppercase tracking-[0.33px] text-ink-muted">
        Development tool · not a screen in the prototype
      </p>
      <h1 className="mt-2 font-display text-display text-ink-display">
        Everstage Signal: token specimen
      </h1>
      <p className="mt-3 max-w-[74ch] text-lede text-ink-secondary">
        Direction: <strong className="font-medium text-ink-primary">Cockpit</strong>.
        Every value in the prototype resolves from{" "}
        <span className="font-mono">src/styles/tokens.css</span>, and every value
        on this page is read back out of the live custom property at render
        time. Contrast ratios are measured against the sheet, not asserted.
      </p>

      <Section
        title="Three planes"
        note="Chrome is the only dark surface and no content ever sits on it. Canvas is the ground and is never content; paper is the panel, and everything that IS content sits on one. Sunken is evidence only, and that exclusivity is the whole reason a receipt reads as a different material."
      >
        {PLANES.map(({ token, note, ink }) => (
          <TokenRow
            key={token}
            token={token}
            note={note}
            swatch={
              <span
                className="grid h-14 w-40 place-items-center border border-hairline-strong font-mono text-mono"
                style={{
                  background: `var(${token})`,
                  color: `var(${ink})`,
                }}
              >
                {token.replace("--", "")}
              </span>
            }
          />
        ))}
      </Section>

      <Section
        title="Rules"
        note="All four are the same warm near-black at rising alpha, so a rule tints itself to whatever it sits on instead of going chalky on white and invisible on the ground. Interior column rules came off the tables in Phase 30: a ruled grid inside a shadowed panel is two containment systems saying the same thing in different languages."
      >
        {RULES.map(({ token, note }) => (
          <TokenRow
            key={token}
            token={token}
            note={note}
            swatch={
              <span
                className="block h-14 w-40"
                style={{
                  borderLeft: `${token === "--rule-record" ? 2 : 1}px solid var(${token})`,
                }}
              />
            }
          />
        ))}
      </Section>

      <Section
        title="Ink"
        note="Three weights, all measured against the sheet. Muted is darker than a conventional tertiary grey because labels also sit on the evidence surface, where anything lighter drops below 4.5:1. A label is still text."
      >
        {(["--ink", "--ink-secondary", "--ink-muted"] as const).map((token) => {
          const value = readToken(token);
          const ratio = value && paper ? contrast(value, paper) : 0;
          return (
            <TokenRow
              key={token}
              token={token}
              ratio={`${ratio.toFixed(1)}:1`}
              note={
                token === "--ink"
                  ? "Every claim the product makes, and every verbatim."
                  : token === "--ink-secondary"
                    ? "Subordinate prose."
                    : "Labels, column heads, and section marks."
              }
              swatch={
                <span
                  className="block w-40 text-body"
                  style={{ color: `var(${token})` }}
                >
                  Sundaram Logistics
                </span>
              }
            />
          );
        })}
      </Section>

      <Section
        title="Type: three voices"
        note="Schibsted Grotesk carries mastheads and the two verdict figures on the comparison. Inter carries every title and all prose. IBM Plex Mono carries anything time-stamped or numeric, always with tabular figures. Hierarchy comes from size, weight, and space, never from colouring a word."
      >
        {TYPE_SPECIMENS.map(({ token, voice, className, style, sample }) => (
          <div
            key={token}
            className="grid grid-cols-[220px_1fr] items-baseline gap-6 border-t border-hairline py-6 first:border-0"
          >
            <div className="font-mono text-mono text-ink-secondary">
              <strong className="block font-sans text-caption font-medium uppercase text-ink-primary">
                {token}
              </strong>
              {readToken(token)}
              <span className="mt-1 block font-sans text-caption text-ink-muted">
                {voice}
              </span>
            </div>
            <div className={`text-ink-primary ${className}`} style={style}>
              {sample}
            </div>
          </div>
        ))}
      </Section>

      <Section
        title="Colour: two rules, and they are the whole system"
        note="One: colour marks where the user can ACT, never how bad something is. Two: --time is used only for elapsed and remaining time. Under Cockpit the accent is the teal, and it goes on the primary button, the selected option, the active nav item, an active filter chip, and a link. All five are places you can do something. Nothing diagnostic takes it. --time gets ink and a 1px rule; the wash exists for the two spans that genuinely need a ground behind them and is not a licence to chip every countdown. There is no red/amber/green health language anywhere, on any deal, any row, or any forecast category."
      >
        <div className="grid grid-cols-2 gap-10">
          <div>
            <p className="mb-4 text-section uppercase text-ink-muted">
              Accent · where you can act
            </p>
            <button
              type="button"
              className="rounded-input bg-brand-accent px-4 py-2 text-secondary font-medium text-ink-inverse hover:bg-brand-accent-hover active:bg-brand-accent-press"
            >
              Decide what happens next
            </button>
            <p className="mt-4 max-w-[46ch] text-secondary text-ink-secondary">
              Tab to it: the focus ring is the accent too, and it is the one
              appearance that does not count, because keyboard navigation has to be
              visible or it does not exist.
            </p>
          </div>

          <div>
            <p className="mb-4 text-section uppercase text-ink-muted">
              Time · elapsed and remaining only
            </p>
            <p className="text-body text-ink-primary">
              You have seven days.{" "}
              <span
                className="font-mono tabular-nums"
                style={{
                  color: "var(--time)",
                  borderBottom: "1px solid var(--time-rule)",
                }}
              >
                Resolves 27 Feb · 4 days remaining
              </span>
            </p>
            <p className="mt-4 max-w-[46ch] text-secondary text-ink-secondary">
              Never severity. Never status. The moment it means "bad", the
              product has a traffic-light system and the argument collapses.
            </p>
          </div>
        </div>
      </Section>

      <Section title="Space" note="Four-pixel base.">
        {SPACE_STEPS.map((step) => (
          <div
            key={step}
            className="grid grid-cols-[220px_1fr] items-center gap-6 py-2"
          >
            <div className="font-mono text-mono text-ink-secondary">
              --space-{step} · {readToken(`--space-${step}`)}
            </div>
            <div
              className="h-3 bg-hairline-strong"
              style={{ width: `var(--space-${step})` }}
            />
          </div>
        ))}
      </Section>

      <Section
        title="Layout"
        note="The Cockpit metrics. The rail survives on the queue, the deal timeline and the comparison; the panel padding is the one that now applies everywhere, because a panel that opens a different distance from its edge than the panel beside it is the fastest way to make a system look unfinished."
      >
        {METRICS.map(({ token, note }) => (
          <TokenRow key={token} token={token} note={note} swatch={null} />
        ))}
      </Section>

      <Section
        title="Radius"
        note="Structure is square. A ledger does not have rounded corners, and radius was doing more than any other single value to make this look like a generic SaaS app. Only controls round, and only avatars are pill-shaped."
      >
        <div className="grid grid-cols-3 gap-4">
          <div className="min-h-24 border border-hairline-strong p-4">
            <strong className="mb-1 block font-mono text-mono text-ink-primary">
              --radius-sm
            </strong>
            <p className="text-secondary text-ink-secondary">
              0px. Tables, sections, receipts, panels, everything structural.
            </p>
          </div>
          <div className="min-h-24 rounded-input border border-hairline-strong p-4">
            <strong className="mb-1 block font-mono text-mono text-ink-primary">
              --radius-md
            </strong>
            <p className="text-secondary text-ink-secondary">
              3px. Buttons and inputs only.
            </p>
          </div>
          <div className="min-h-24 border border-hairline-strong p-4">
            <strong className="mb-1 block font-mono text-mono text-ink-primary">
              --radius-avatar
            </strong>
            <p className="text-secondary text-ink-secondary">
              Full round. Avatars, and nothing else.
            </p>
            <div className="mt-3 grid size-7 place-items-center rounded-avatar border border-hairline bg-sunken text-caption text-ink-secondary">
              RM
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
