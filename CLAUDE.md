# Everstage Signal

Persistent context for every session on this repo. Read this before writing code.

---

## What this is

An interactive design prototype for a product design take-home. It demonstrates a
solution to **CRM hygiene and forecast blindsiding** for a B2B sales team, built as a
fourth product in the Everstage family alongside **Incentives, CPQ, and Planning**.

It is a demo. No backend, no auth, no persistence, no routing library beyond what a
linear click-through needs.

The scenario is Anvaya Observe selling to Sundaram Logistics — a ₹72,00,000 deal that
dies over nine weeks while every warning sign sits unread in systems the company
already pays for. Priya Raghavan is the AE. Rohit Deshpande is her manager.

## The core thesis

> Every signal is captured with a receipt, shown to the rep first, and the rep controls
> how it travels up — but not whether it travels.

The second half is the part that matters. Priya controls the **form and timing** of
escalation. She does not control **whether** the signal exists. If the UI ever lets her
suppress a signal, the thesis is a lie.

**What "form" means — revised in Phase 21, and this supersedes everything below it.**
It used to include *visibility*: three of the four manager rows rendered a locked
receipt, and the rep chose whether Rohit could open the recording.

That is gone. **Managers have full access to every recording, thread and field history,
on every row, under every option** — which is what Gong, Chorus and Clari do, and a
product in this category that withheld evidence from a manager would be describing a
world its buyer does not live in. It would also lose the argument the first time an
admin pointed out they can flip the permission themselves.

So "form" now means **timing, queue position, forecast treatment, and framing**, which
are four things the product genuinely controls rather than one it only appeared to.
One thing is retained from the old promise, and it is the half that survives contact
with the real permission model: **the rep sees when the manager opens a recording.**
Mutual visibility rather than a lock. `Disclosure.openedByManagerAt` carries it, and
Kaveri is set so one row in the queue demonstrates it rather than promising it.

The reason she stays quiet today is not that updating the CRM is hard. It is that
updating the CRM is **expensive to her** — telling the truth costs her a Commit,
triggers an inspection ritual, and visibly moves her commission number down, because
Everstage's Crystal feature already shows reps a live pipeline-based payout forecast.
Phase 5 exists to decouple "flag a risk" from "lower my forecast."

## The design direction — "Cockpit" (Phase 30, CURRENT)

Phase 30 adopts the design system of the FinOps **bill-verification cockpit**
(`~/Desktop/Sandeep Balaji Portfolio/bill-verification-cockpit.html`) wholesale, and
keeps this product's argument intact underneath it. Read this section first; the
Ledger section below it is retained because most of its reasoning still holds and
because every rule Cockpit reverses is only legible against the rule it replaced.

**The inversion, and everything follows from it.** Ledger was one warm sheet with no
cards on it anywhere, and structure came from rules. Cockpit is a cool grey ground
(`--canvas`, `#f5f6f8`) that is **never content**, with white panels on it that
always are. Consequences, in order:

- **Panels come back.** White, 1px hairline, 8px radius, `--shadow-card` — a stack of
  three near-invisible layers whose job is to say "panel" so a border does not have
  to. `--surface-raised` and `--raised` used to alias onto the sheet specifically to
  enforce "no cards, ever"; they now resolve to white, and every legacy rule asking
  for a panel gets one.
- **Interior COLUMN rules come off the tables.** The cockpit's own eight-column table
  has none — it holds columns apart with cell padding and alignment. A ruled grid
  inside a shadowed panel is two containment systems arguing. Row rules stay.
- **Radius returns.** 8px panels, 6px controls, 4px pills, 26px on the phone frame.
  Ledger set structure to 0px to stop the product looking like generic SaaS; the
  cockpit is confident enough in its density and palette that it does not need to.
- **The spine goes.** Two-column screens (deal view, disclosure, correction) put the
  ground between their columns instead of a 1px rule. Two panels are already separate
  objects; a rule between them draws a boundary that has been drawn.
- **Row hover moves off the accent** onto `--row-hover`. Hover is not an action.

**The palette is the cockpit's.** Teal `#0d5c63` for the accent, stone ink
`#1c1917 / #57534e / #706962`, amber `#b54708` for time, and all four rules are the
same warm near-black at rising alpha so they tint themselves to whatever they sit on.
The full semantic vocabulary (success / danger / info) is declared in `tokens.css`
because a design system is not adopted by taking half of it — but it is wired only to
state, never to deal health.

**Three voices, and the display face is no longer rationed.** Schibsted Grotesk
(display), Inter (UI), IBM Plex Mono (figures) — all three self-hosted as latin
subsets, because the cockpit links them from Google Fonts and this build cannot.
The old serif had to appear once per screen to keep its authority; a grotesk carries
weight instead of contrast, so it can head every panel without going hoarse.

**WHAT DOES NOT CHANGE — this is the product, not the skin.** The two colour rules
survive the swap untouched: colour marks where the user can ACT and never how bad
something is; `--time` is only ever elapsed or remaining time. There is no
red/amber/green health language on any deal, any row, or any forecast category.
Commit still differs from Best Case by **weight and fill, never by hue** — it is a
heavier commitment, not a worse one. Sunken is still exclusive to evidence.

---

## The previous direction — "Ledger" (Phase 19), superseded by Phase 30

The product's atomic unit is **a piece of testimony with a timestamp**: a sentence
someone said, at 00:31:47, that turned out to matter.

The previous direction, *Record*, had that argument right and the object wrong. It
rendered the idea as white cards floating on beige — which is what every dashboard looks
like — and spent 232px of near-black sidebar on three inert nav items and roughly seven
hundred pixels of void.

Ledger keeps the argument and changes the object. **The product is not a set of cards
about a record; it is the record.** Three moves, and everything else follows:

**1 · THE SHEET.** One plane, edge to edge. **No cards, ever.** Containment is done with
rules — horizontal between rows, and critically **vertical between columns**. A column
rule runs the full height of a table and is the one thing a card cannot do; it is the
difference between a ledger and a list. `--surface-raised` is aliased onto `--paper` in
the token layer precisely so that any legacy rule asking for a floating card silently
gets the sheet instead.

**2 · THE RAIL.** Every screen carries a fixed left column of timestamps with a rule down
its edge. The RecordMark motif is promoted from a decoration used in five places to the
layout itself. `--rail-width` is one token and the pipeline, the manager queue, the
held-back list, the deal timeline and the comparison all sit on it.

**3 · THE SIDEBAR.** A conventional 232px left sidebar, and it carries the **entire**
chrome: the wordmark, the four Everstage products, the sections nested under Signal, the
trust ledger, the tour link and the persona switch. There is no top bar at all.

That completeness is the design. The original build's sidebar was never wrong for being a
sidebar — it was wrong for holding eight items and then roughly seven hundred pixels of
void, which made the most visually dominant element on every screen the one carrying the
least information in the product. The fix is not a narrower sidebar; it is a sidebar with
everything in it. `margin-top: auto` pins the ledger, the tour and the persona switch to
the foot, because empty space at the *foot* of a sidebar reads as normal and empty space
in the *middle* reads as unfinished.

It sits on `--canvas`, one step off the sheet, with a `--rule-strong` down its right
edge. Near-black made it the loudest thing on screen, and the loudest thing on screen
should be the deal that needs a decision. `--chrome` survives only on the two genuinely
dark surfaces left in the system: the device staging area on the capture screen, and the
guided-tour bar.

The trust ledger is in the navigation rather than buried on the correction screen, which
matters — a precision figure nobody looks at is not precision.

**Three planes.** `--chrome` for the two dark surfaces left in the system — the device
staging area and the tour bar — and no content ever sits on it;
`--paper` for the sheet; `--sunken` reserved **exclusively for evidence**. That
exclusivity is what makes a receipt read as a different material.

**Three type voices, and the serif is RATIONED.** Instrument Serif appears once per
screen — the masthead — plus the two verdict figures on the comparison. Inter carries
every title (`--text-title` is Inter 600, not serif). JetBrains Mono carries anything
time-stamped or numeric. Record let the serif style card titles too, which put eight
serif elements on one screen and left the masthead with nothing to be bigger than.

**Square corners.** `--radius-sm` is 0px and covers everything structural. Only buttons
and inputs round, at 3px. Radius was doing more than any other single value to make this
look like a generic SaaS app.

**Two colour rules, and they are the whole system:**

1. **Colour marks where the user can ACT** — never how bad something is. Actionable is
   accent; diagnostic is neutral. A deal in trouble is not red; it is a deal with a
   decision attached, and the *decision* carries the colour. The accent appears in
   **exactly three places** in the whole application: the primary button, the selected
   row, and the active sidebar section's 2px left rule. The active *product* takes
   weight and full ink rather than the accent, because it is a heading for the sections
   beneath it — an accent there would put two accent marks stacked in the sidebar doing
   the same job twice.
2. **`--time` is used only for elapsed and remaining time** — countdowns, silence gaps,
   "none booked", span markers. Never severity, never status. **It gets ink and a 1px
   rule, and no fill.** Record intensified this rule into filled ochre chips, which is a
   traffic light wearing a single colour — the exact thing this system claims not to
   have. `--time-wash` survives only as a compatibility alias at very low alpha.

**Fonts are self-hosted** (latin subsets, 93 kB) because Google Fonts is a network
dependency and the standalone HTML must work from `file://` with nothing.

## The design system rule

**Linear's structural discipline** — hairline borders, dense information, a restrained
type scale, hierarchy from size and space rather than colour — with **Everstage's brand
colour used ONLY as accent**, and with the density pushed further than Linear takes it,
because the object being imitated is a ledger rather than an issue tracker.

The reference doc is Linear's *marketing* system (dark canvas, lavender). Only its
structure carries over. The palette does not.

Everything else is a warm-neutral ramp. If surfaces and rules get tinted with the brand
hue, the result is a themed dashboard, which is the opposite of the goal.

**Phase 30 replaces the palette and keeps the discipline.** The table below is current:

| Token | Value | Role |
|---|---|---|
| `--accent` | `#0d5c63` | The cockpit's teal. Where the user can act, and nowhere else |
| `--ink` | `#1c1917` | Every claim, every verbatim |
| `--paper` | `#ffffff` | The panel — every piece of content sits on one |
| `--canvas` | `#f5f6f8` | The ground. Never content |
| `--sunken` | `#eef0f2` | Evidence only. The receipt, and nothing else |
| `--time` | `#b54708` | Elapsed and remaining time, ink and rule only |

The superseded Ledger values, for reference: accent `#1f47d0`, ink `#16181c`, paper
`#fbfaf7` (the sheet), time `#8a5a18`.

---

## NON-NEGOTIABLE CONSTRAINTS — apply to everything you write

```
COLOR
- Cool-grey ground, white panels, stone ink. Teal accent, amber time.
- Two rules govern colour, and nothing else does:
    1. Colour marks where the user can ACT, never how bad something is.
       Actionable is accent; diagnostic is neutral.
    2. Time gets its own hue (--time, amber) for elapsed and remaining time
       only. Never for severity.
- The accent goes on the primary button, the selected option, the active nav
  item, an active filter chip, and a link. All five are places you can do
  something. Nothing diagnostic ever takes it, and neither does hover.
- --time is essentially never a fill. Ink plus a 1px rule. --time-wash exists
  for the two spans that need a ground behind them (the silence gap, the
  escalation clock) and is not a licence to chip every countdown.
- NO gradients anywhere. No background-clip:text.
- The semantic palette (--success, --danger, --info) exists in tokens.css and
  is wired to STATE ONLY — sent, synced, dismissed. NEVER to deal health,
  forecast category, or how worried anyone should be. This product does not
  have health scores and must never look like it does. Risk is communicated
  through evidence and typography, never through colour-coding.
- Commit differs from Best Case by weight and fill, never by hue.

STRUCTURE — the Cockpit rules (Phase 30). They supersede the Ledger block that
this replaced, which said the opposite about cards, radius and column rules.
- PANELS ARE THE UNIT. White, 1px --rule-hair, --radius-sm, --shadow-card,
  --panel-pad inside. Anything that is a discrete piece of content gets one.
- NEVER a panel inside a panel. If a block already sits in one, it gives its
  containment back and uses a hairline instead (see `.week .fields`, `.crm`).
- WHEN SOMETHING BECOMES A PANEL, CHECK ITS `:first-child` RULES. Under Ledger,
  rows on a sheet dropped their top padding on the first item because the sheet
  supplied it; on a panel that puts the first line on the border. Phase 35
  found four screens still doing this. A `:first-child` that zeroes padding is
  only correct while its parent is supplying that padding itself.
- Panels never touch. If two are adjacent, the ground goes between them — check
  that the one above has a bottom margin, not just that the one below has none.
- A padding SHORTHAND discards every longhand set before it. Panels whose
  contents are absolutely positioned (`.clock`) reserve space with padding but
  position with offsets, and the two are not interchangeable: `bottom: 0`
  resolves against the padding box, so padding cannot move it.
- The ground is never content. Anything sitting directly on --canvas — filter
  bars, toolbars, notes — is a missing panel.
- NO interior column rules in a table. Padding and alignment hold columns
  apart, which is what the cockpit does. Row rules stay, at --rule-hair.
- Table headers sit on --head-bg and stay sticky. Rows hover on --row-hover.
- Two-column screens put the GROUND between the columns, not a spine rule.
- The rail survives on the manager queue, the deal timeline and the comparison
  — a fixed --rail-width mono stamp column. It left the pipeline in Phase 27.
- Chrome is split by KIND across two edges, and the split is the rule:
    · the LEFT SIDEBAR is navigation and only navigation — products, the
      sections under Signal, the ledger, and the account block (help, tour,
      persona switch) pinned at the foot by margin-top:auto. White, hairline
      right edge. The active nav item is a filled rounded row with a short
      accent bar in the gutter beside it, OUTSIDE the fill: a 2px border on a
      6px radius bends round the corner and stops reading as a marker.
    · the TOP BAR (Phase 34) is identity and change — breadcrumb, global
      search, notifications, settings, profile. It carries NO navigation
      between sections. Phase 19 said there was no top bar; that was a claim
      about navigation and it still holds.
  Nothing goes in the top bar that answers "where can I go", and nothing goes
  in the sidebar that answers "who am I". The persona switch stays in the
  sidebar foot despite reading as an account control — it is the one thing a
  reviewer must find in under a second.
- The accent appears at most ONCE on the top bar at a time (the focused search
  field, or an open menu's active row). The avatar is neutral and the unread
  badge is ink: persistent chrome is the most expensive place to spend a
  rationed colour, because you pay for it on every screen.
- Border radius: 8px panels, 6px controls and inputs, 4px pills, 26px on the
  phone frame. Nothing pill-shaped except avatars.
- Shadows: three tokens, --shadow-card / --shadow-raised / --shadow-overlay,
  each a stack of three near-invisible layers. Card is the resting panel;
  overlay is for the tour bar and the device frame, which genuinely float.
- Content sits at --measure with --gutter margins. Prose inside it caps at
  --measure-prose. Do not centre a narrow column on a wide canvas and leave
  a third of the screen empty; give the space a second column or take it.

TYPE
- EVERY --text-* SIZE CARRIES ITS OWN LINE-HEIGHT AND LETTER-SPACING. Setting
  `font-size: var(--text-secondary)` alone makes the element inherit whatever
  leading its ancestor has; doing that in 200 of 300 places is what turned an
  11-step scale into 52 rendered styles before Phase 34. Either declare the
  pair in your rule, or add the selector to section 2 of the Phase 34 block in
  ledger.css. There is no third option that keeps the scale a scale.
- Hierarchy comes from size, weight, and space only.
- Schibsted Grotesk heads mastheads and the two comparison verdicts. It is a
  grotesk, so it carries weight rather than contrast and no longer has to be
  rationed to one appearance per screen the way the old serif did.
- A title is Inter 600 at 15px. Body is Inter 400 at 14px.
- Never colour a word for emphasis. Never use <mark>.
- IBM Plex Mono for timestamps, durations, dates, dollars, and percentages,
  always with tabular-nums. Never on prose, never on a name.

DECORATION
- No emoji anywhere in the UI.
- No glowing or pulsing status dots.
- No pastel icon tiles. No badge or pill spam.
- No 01/02/03 step markers.
- Icons only where they carry meaning that text cannot. Default to no icon.

COPY
- THE PRODUCT NEVER EXPLAINS ITS OWN DESIGN INSIDE ITSELF. Before writing any
  sentence, ask: would a user of this product need to read this, or is it
  defending a decision to someone evaluating the design? The second kind goes
  in a file comment or in docs/thinking.md, never on a screen. Phase 37 removed
  a dozen of them. The tells: a sentence about what the product "is not", a
  sentence justifying why a screen stops where it does, and any sentence whose
  subject is the product rather than the deal.
- Screens address the user in the SECOND PERSON. A screen that narrates what
  the product did for Priya is a case study; Priya is the one looking at it.
- Currency is rupees, grouped Indian-style through formatMoney. Never a bare
  numeral where a figure is money.
- Specific over punchy. Never "not just X — it's Y."
- No kickers above headings.
- No invented stats (10k+, 99.9%, 24/7).
- Product copy speaks plainly. Priya is busy and mildly sceptical;
  write for her.

DATA
- Never render placeholder text. Every name, number, and date comes from
  the fixture data. If a field has no value, design the empty state.

Ask before adding any dependency beyond the ones already installed.
```

---

## Stack

Vite + React + TypeScript + Tailwind CSS v4. Nothing else.

`src/styles/tokens.css` is the single source of truth for every value. It is plain CSS
custom properties with no framework syntax, so it can be loaded with or without a build
step. `src/styles/app.css` maps those tokens into Tailwind's theme with `@theme inline`,
which generates utilities that reference the custom properties rather than redeclaring
them.

**No component may contain a raw hex value.**

### Deviations from the build plan, and why

- **Tailwind v4 `@theme` instead of `tailwind.config.ts`.** v4 is CSS-first; a JS config
  is legacy. The plan's requirement — tokens usable as Tailwind classes, no hex in
  components — is met, in one file instead of two.
- **`specimen.html`, `gallery.html` and `screens.html` at the repo root are LEGACY and
  are not maintained.** They existed because there was no Node runtime on the build
  machine and they were the only way to render anything. Node 24 is installed now, the
  dev server and the headless-Chrome capture are the verification path, and as of Phase
  19 the static mirrors are several directions out of date. Do not read them as a
  reference for the current system and do not update them — `/tokens` is the specimen
  sheet, and it reads every value back out of the live custom property at render time.
- **Primitive styling lives in CSS, not Tailwind utilities.** Semantic classes
  (`.receipt`, `.pipeline__row`, `.btn`) keep the styling in one place with the reasoning
  attached to it. Tailwind still carries layout in `/tokens`. No hex either way.
- **The stylesheet order is load-bearing**, and it is declared in `app.css`:
  `tokens → components → screens → ledger`. `components.css` and `screens.css` are the
  structural base — grids, reveal mechanics, accessibility affordances, all still sound.
  `ledger.css` is the current direction and must win over both. It replaced `record.css`,
  which was deleted rather than left in place; stacking a fourth override layer on three
  is how the CSS got to 4,400 lines in the first place.
- **Self-hosted webfonts** (Schibsted Grotesk, Inter, IBM Plex Mono; latin subsets,
  115 kB) rather than a system stack. Phase 30 swapped the display and mono faces to
  the cockpit's; Instrument Serif and JetBrains Mono are still on disk, unreferenced. Google Fonts is a network dependency and the
  standalone HTML has to work from `file://` with nothing. The build script inlines them
  as base64 data URIs.

### Running it

Node 24.18.0 LTS is installed at `~/.local/node` (user-space, no sudo) and on `PATH`
via `~/.zshrc`.

```
npm install && npm run dev     # http://localhost:5173
npm run build                  # tsc -b && vite build
npx tsc -b                     # typecheck alone
```

**If `npm install` ever fails with `Class extends value undefined`:** an older Node
install was previously orphaned at `~/.local/node`, and extracting a new tarball over it
left a stale nested `minipass@3.3.6` shadowing npm's bundled 7.1.3. Fix is `rm -rf
~/.local/node` before extracting, never merge into it.

**npm 11 gates postinstall scripts.** esbuild's places the darwin-arm64 binary Vite needs;
run `node node_modules/esbuild/install.js` after a fresh install, or
`npm approve-scripts`.

### Screenshot verification without a browser session

Still useful for deck captures and for the static mirrors:

```
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless --disable-gpu --hide-scrollbars --force-device-scale-factor=2 \
  --virtual-time-budget=3000 --window-size=1100,3000 \
  --screenshot=out.png "http://localhost:5173/#/compare"
```

---

## Calendar

The story runs in **Q1 2026**, and that year is load-bearing — it is the one that makes
every weekday in the brief true at once:

| | |
|---|---|
| Fri 20 Feb | The 41-minute call. The signal exists at 13:31:47. |
| Mon 23 Feb, 8:50am | `PROTOTYPE_NOW`. Rohit's queue, with exactly **4 days remaining**. |
| Tue 24 Feb | Shalini's 18 minutes — and Ravi's 21 Feb email says "Shalini can do Tuesday". |
| Wed 25 Feb | Sundaram's competitor escalates — 120h after the call, not 7 days. |
| Wed 18 Mar | Closed Lost. 26 days after the signal existed. |

`thread_silent` counts **21 Feb → 17 Mar = 24 days**, verified. Every span in the
fixtures was checked arithmetically, not eyeballed.

## Decisions taken where the source material conflicts

- **The 20 Feb call time.** The primer heads the section "Feb 20, 11:00am" but its
  hour-by-hour table places the Sundaram call at 1:00pm. The fixtures use
  **13:00–13:41**, the more specific of the two. Phase 3 sets its screen at 4:47pm, so
  its header must read *earlier today*, not *just now*.
- **Evidence is a snapshot at `detectedAt`, not a running total.** Phase 1 describes
  `buyer_absent` as "attended 1 of 6 calls, not since 24 Feb" and `no_next_meeting` as
  "32 days" — but Phase 3 puts both on the rep's screen on **20 February**, when neither
  is yet true. The signals fire on 20 Feb carrying what was true on 20 Feb: Shalini has
  skipped all three calls she was invited to, and this call ended with nothing booked
  after it. The contact record in `accounts.ts` holds the full historical count.
  `getSignalsForDeal(dealId, asOf)` exists so a screen can only ever be handed signals
  that had already fired.
- **`thread_silent` is anchored on 21 Feb, not 24 Feb.** A strict 24-day zero-inbound
  window cannot contain the 10 March reply, which the brief also requires. So the count
  runs from the last inbound that actually answered a question, and the 10 March
  three-liner is the receipt's verbatim rather than a contradiction of it. That reads
  better anyway — the evidence *is* the non-answer.
- **The Phase 7 false positive moved to Arka Systems.** Phase 7's example copy names
  Karthik, "one of Ravi's engineers" — but Karthik is on Sundaram, and Sundaram's
  competitor signal is the real one. The marginal signal sits on Arka instead, with
  Imran Shaikh naming Datamark in passing at 00:26:12. `HALBERD_DISMISSAL_NOTE` carries
  Priya's dismissal text in the same voice as the brief's example. **Phase 7 should use
  that constant, not the names in the prompt.**
- **Karthik Iyer added as a fourth Sundaram contact.** The brief lists three; the 20 Feb
  transcript needs a third voice for the SSO questions, and Phase 7's prompt refers to
  him by name.
- **Signals are seeded `new` with `disclosure: null`**, because that is what is true on
  the rep's screen when the call ends. `PRIYA_MERIDIAN_DISCLOSURE` is the choice she
  makes at 16:52 on 20 Feb; the manager queue reads it, and Phase 8 applies it as the
  click-through's starting state. `managerSees` carries **no countdown** — days
  remaining derive from `escalatesOn` at render time.
- **`brand-tokens.md` maps risk to red and warning to amber.** The constraints block
  bans a red/amber/green semantic palette outright. The constraints win. Only accent,
  ink, and paper carry over from that file.
- **Phase 8's "6 days" span** does not follow from a 7-day Option A window (20 Feb →
  27 Feb). Settle it when building the comparison rail; the fixtures say 7.

---

## Phase log

- **Phase 41 · THE THINGS A SCREENSHOT SHOWS AND A CHECKLIST DOES NOT.** A
  render-and-look pass over all fourteen routes. No new screens, no new
  argument, no data changes. Twelve defects, and they fall into four groups.

  **1 · THE PHONE DID NOT FIT ITS OWN FRAME, and it never had.** The capture
  screen carried 844px of content plus a 63px pinned action inside an 844px
  device, so the fold always landed somewhere and wherever it landed it landed
  mid-sentence: at 1440 × 900 it cut "Nothing is booked after this call"
  through its second line; a viewport taller it sliced "Follow-up drafted · 4
  paragraphs" through the middle of the glyphs, with the footer hairline drawn
  across the letterforms. Two causes, both fixed.

  The height cap reserved **180px for 119px of chrome** — a 55px top bar and
  two 32px staging paddings — and the 61px difference came off the frame at
  every viewport. It is `calc(100vh - 124px)` now. And the content was 64px
  over: an **empty `<p class="capture__surface">`** left behind by Phase 37 was
  still rendering its 12px margin, and the rest came out of whitespace (three
  signal cards at 12px rather than 16, one 32px gap to 20, the scroll's own
  bottom padding). Measured after, at the full frame: **content 776 into 781
  available — the whole screen renders with no scrollbar at all**, and below
  844 the fold falls in the gaps between blocks rather than through them.

  **2 · THREE EMPTY ELEMENTS FROM PHASE 37, all still occupying space.** The
  one above, plus `.correction__note` and `.rule__scope` on the correction
  screen. Each was a real box with a real margin and a place in the
  accessibility tree, holding a single space. **When copy is removed, remove
  the element** — a swept sentence leaves a hole that only a geometry check or
  a screenshot finds. A fourth, on the comparison, was removed with the fix
  below. The sweep is clean now: every remaining empty node in the build is a
  CSS-drawn mark (the topbar divider, the clock's edge ticks, Phase 40's
  consequence bullets).

  **3 · FOUR THINGS THAT WERE TRUE OF SUNDARAM AND PRINTED ON EVERY DEAL.**
  The deal view is parameterised and its prose was not, so `#/rep/deal/deal-arka`
  read **"Three things done while you were on other calls"** above one panel
  saying there is no draft and another saying nothing has been retrieved;
  **"Not sent"** as the status of a draft that does not exist; and **"Said on
  12 January. Never made it into the record."** directly above "Nothing
  retrieved yet." The count is now the panels that have something in them, the
  status renders only with a draft, and the date is read off the call the first
  retrieved fact cites. Also `/rep/followup`: **"while Priya was still in the
  car park"** — the screen narrating the user to herself, the case-study voice
  Phase 37 took out of every other screen and missed here.

  **4 · SEVEN VISUAL DEFECTS.**
  - **The commission curve had a line through its own figure.** "104% ·
    ₹19,08,000" is ~112 user units wide, right-anchored on the plot edge, so
    its left end reached back past the threshold at x=316 — the threshold rule
    and both strokes crossed the digits. On the one screen whose argument is
    that this number does not move, it read as struck out. Two lines now: the
    name stays right of the threshold, the figure drops below the base stroke
    and takes a knockout in the panel's own paper.
  - **`.crm__boundary` capped its own border.** `max-width: --measure-prose` on
    the element capped the `border-top` with it, so the rule closing the record
    ran 606px across a 690px panel. The panel is already narrower than the
    prose measure; the cap was doing nothing for the text.
  - **The cold start's third panel spanned the grid and then refused the
    width**, landing its right edge at 980 — aligned with neither the column
    above it nor the grid. One column now, two edges shared.
  - **Two links four pixels apart, styled differently** on `/rep/week`: the
    review toggle accent at weight 500 with no underline, the cold-start link
    accent at weight 400 with a permanent one. Nothing distinguishes them in
    kind.
  - **The follow-up's pager was two captions.** The only two ways off that
    screen rendered as muted grey text with no underline, on the ground under
    the panel. They take Phase 34's link treatment.
  - **The comparison's precision line sat on `--canvas`**, which the surface
    model does not allow, preceded by the fourth empty `<p>`. It is inside the
    panel with the rails it qualifies.
  - **The rail's span label overlapped the first date under it** by 5px, on the
    second rail only — a wide span like "26d" is centred somewhere else and hid
    the collision. The label row clears it by 8px now.

  **5 · THE CRM RECORD ROW WAS THREE THINGS IN ONE CELL.** `written 19 Feb`,
  `Edit` and `Keep` shared the row's right-hand cell in one nowrap flex row
  four pixels apart, and the two actual controls were 11px of `--ink-muted`
  with no padding, no edge and an underline only on hover — the same colour as
  the captions around them and a shade lighter than the amber stamp beside
  them. **The two things a reader could do to a row were the quietest marks in
  it, and the one that only expands a footnote was the one that looked like a
  link.** The old rule's reasoning was right and its conclusion was not: five
  rows carrying ten FILLED controls would indeed put ten accent marks in a
  panel about restraint, but the answer to that is an outline, not an absence.

  Three moves. **The provenance goes under the value it describes** — "written
  19 Feb" is a fact about that value, not about the row's controls — with a
  CSS-drawn caret for the disclosure and no permanent underline. **The last
  cell becomes controls and nothing else**, hairline outline, 6px radius, ink
  rather than muted, and it is not rendered at all on the manager's read-only
  view so the value takes the width back. **The column is reserved at 96px and
  the pair is left-aligned in it**, because right-aligning a variable-length
  group puts Edit under Keep on any row where Keep has been used or a conflict
  is waiting: the same control in two places down one short list. Rows keyed on
  `:has(.crm__meta)` take 16px of padding since they are two lines deep now;
  the five refused fields above the divide are still one line and keep their
  rhythm. The conflict pair inside the value cell went 16px → 8px, which was
  the right gap between bare text and too much between two outlined controls.

  **6 · THE GUIDED TOUR, AND PHASE 40 BROKE PHASE 38 WITHOUT TOUCHING IT.**
  `.tour__note` reserves a fixed number of lines so the card does not resize
  between steps, and the reservation was three. **Every note now renders two.**
  Phase 40 rewrote all seven to take the em dashes out, every one came back a
  line shorter, and nobody re-measured — so six of the seven steps carried a
  22px hole between the sentence and the step track. Measured: 38px from the
  last line of text to the track on steps one to six, against the intended 16
  on step seven, the only note still filling three lines because its handoff
  takes the third. The reservation is two now: 199px on steps one to six, 219
  on the last. The maximum is unchanged, so nothing downstream of it moves.

  **THE OPENING CARD'S STEP LIST HAD A RAGGED CORNER, from one label being ten
  pixels too long.** Two columns in a 640px panel give each label 236px after
  the index, and "Ten minutes before the pipeline review" needs about 245. It
  wrapped, which made the third row two lines deep, which left the seventh step
  43px below the sixth where every other row sits 23 apart, with an empty cell
  beside it. Widening the column would leave the shape hostage to the longest
  label anyone writes next, so it is one column: seven items in the order they
  happen, even rhythm, no orphan.

  **THE SCREEN RESERVATION WAS A ROUND NUMBER RATHER THAN A MEASUREMENT.** The
  card is `bottom: var(--gutter)`, so at its tallest it stands 243px off the
  bottom of the window, and `.shell:has(> .tour) .shell__screen` reserved 200.
  **The last 43px of every screen could not be scrolled out from under the card
  however far you scrolled** — and on the comparison that band is exactly where
  the closing sentence and the precision line sit, so the only way to read them
  was to collapse the card. The whole argument for a corner card is that it
  sits over ground the viewer can move; the reservation is that footprint plus
  8px now, and a walk of all six scrollable steps at maximum scroll returns
  **0 elements under the card**. The 20px the note reservation gave back also
  uncovered the second rail's "Escalates to Rohit" and "Close date" labels on
  step four, which is the step the tour reorders to fourth because it is the
  argument.

  **7 · THE MANAGER QUEUE'S LAST ROW WAS INSET BY 56px, and the cause is a rule
  Phase 35 already found and only half removed.** `.queue__body` is the name of
  the right-hand column inside a queue row, and it was also sitting in the
  screen-container selector beside `.team__body`, `.correction__body` and
  `.compare__body`, which carries `max-width: --measure` and **`margin: 0
  auto`**. Phase 35 diagnosed exactly this collision and neutralised the
  padding half of it with a `.queue__row .queue__body` override; the margin
  came along in the same declaration and stayed.

  **`margin: 0 auto` does nothing to a grid item while the item fills its
  track**, which is why it survived four review passes: four of the five rows
  carry enough text to reach the 1006px column, so the auto margins resolve to
  zero. The fifth is Dhruva Legal, whose finding and recommendation are each
  one line — content max 893px, so the auto margins split the remaining 113 and
  centred the whole body. Its rule, title, evidence, WORTH DOING label and
  buttons all sat 56px inboard of the four rows above it. **A dead rule that
  only misaligns the row with the least to say is the kind that survives a
  review.** The name is out of the selector now rather than overridden again;
  measured after, all five rows report rail `[289, 96]` and body `[385, 1006]`.

  **8 · THE PIPELINE TABLE HAD STOPPED BEING A TABLE.** The "Needs you" rows
  had drifted into cards wearing a table's chrome. The company cell stacked
  five things — name, finding, Decide, escalation window, "+N more" — which
  made the row **150px** tall, while the seven cells beside it were single
  lines centred in that height. So the deal's name sat at the top of its row
  and the deal's own amount, stage, forecast, type, close date, last touch and
  next meeting sat fifty pixels below it, level with the middle of a sentence.
  **Nothing in the row was on the same line as anything else in the row**, and
  the screen's two groups were built on visibly different geometry while
  claiming to be one table.

  **THE FIX IS BASELINE ALIGNMENT, NOT A WIDER BAND — and the first attempt got
  that wrong, which is worth recording because the wrong version was defensible
  and still looked bad.** It moved the finding onto its own band spanning
  `1 / -1`, which did make the row one line and did align every cell. It also
  put a deal's prose underneath AMOUNT, STAGE and FORECAST: text running the
  full width of a table whose every other row keeps its words in one column.
  It reads as text that has escaped its cell, because that is what it is.

  The finding stays in the company column, stacked under the name it belongs
  to. What actually needed fixing was the row's `align-items`, and only that:
  the seven data cells were CENTRED against a tall company cell, which is the
  whole of why the name sat at the top of a 150px row and its own figures sat
  fifty pixels below. **Baseline on the row puts a deal and its figures on one
  line**, and that is the only thing that makes the block underneath read as
  belonging to the row above rather than as a paragraph between two rows.

  Three levels instead of five — the deal and its figures, what fired, when it
  travels — with the "+N more" note joining the escalation line as a second
  short note rather than a fifth stacked level. Header row **48 → 33**; plain
  rows a constant **48**.

  **THE STACK'S RHYTHM AND ITS LEFT EDGE, both measured.** The four things in
  the cell sat at gaps of **13 / 6 / 2 / 10** — the largest space between a
  deal and its own finding, and near-identical spaces everywhere else, so
  proximity grouped nothing. They are **8 / 6 / 2 / 16**: the name, the finding
  and its two notes close enough to read as one block, the action set apart
  from it. And `Decide` carried `margin-left: var(--space-2)` from when it sat
  inline after the sentence — it survived two rearrangements, so the name, the
  finding and both notes started at 285 and the button's border started at 293.
  Eight pixels is small enough to look like a mistake rather than an indent,
  which is what it was.

  **WHY TRIMMING THE NAME CELL DID NOTHING**, since the first attempt at the
  8px gap changed the number not at all: the band is a grid item on the SECOND
  row, so it starts below the tallest item on the first — and that is the data
  cells at 12px above and below a 20px line, not the name. The padding has to
  come off all eight, and only on rows that carry a band.

  Two details followed the band back into the column: the separator drawn between
  the two notes stranded itself at the head of the second line the moment the
  pair wrapped, which inside a 400px column is always, so the space between
  them is the separator now; and `-webkit-line-clamp: 2` was a uniform-row
  rule for rows that are not uniform, cutting the finding to "…in the diary and
  the" at 1000px. Four lines is what the longest takes in the narrowest column,
  and at 1440 they all take two, so nothing changes there.

  **THE HEADER DID NOT LINE UP WITH ITS OWN COLUMNS, in four of eight.** LAST
  TOUCH and NEXT MEETING wrapped to two lines in columns 10px and 4px too
  narrow for their labels — and a wrapped label in a right-aligned column
  left-aligns its own lines inside a right-aligned box, so those two headers
  disagreed with their figures by **27px and 28px**. Amount and Close were 4px
  out for a different reason: `.th` is a flex row with a 4px gap and the sort
  caret span was rendered always, empty, **so it cost its gap whether it had a
  glyph in it or not** and pushed every numeric label off the digits it labels.
  The caret renders only where it sorts now, the two columns are wide enough,
  and nothing in the header may wrap. Measured after: header and cell edges
  identical in all eight columns, and the same eight in the second group.

  **ONE TRAP WORTH THE NOTE.** The company cell carried `justify-content:
  center` to centre its five-item stack, and turning the cell back into a row
  turned that same declaration into horizontal centring — every company name
  floated in the middle of a 400px column. **The axis a flex declaration acts
  on changes with `flex-direction`**, so that is the pair to re-read whenever
  one of them moves. Also: appending the band made `:last-child` stop being the
  eighth cell, which silently dropped the panel padding from the last column on
  signal rows only; that selector is `:nth-child(8)` now.

  **AND ONE REGRESSION, SHIPPED AND CAUGHT, WHICH IS THE REAL LESSON.** The
  widened columns went in as a fresh `.pipeline__head, .pipeline__row` block at
  the END of this stylesheet — where it outranked the same selector inside
  `@media (max-width: 1360px)` and `@media (max-width: 1100px)`. **The table
  stopped collapsing on a narrow or zoomed viewport**, the fixed widths overran
  the panel, and everything after STAGE was clipped. A responsive rule can only
  be overridden by a later one at the same specificity, so **a base value
  belongs in the base rule, never in a section appended at the end.** This file
  is organised as append-only override layers and that is exactly the shape
  that makes this mistake easy.

  Fixing it forced the narrow widths to be measured properly, and two more
  things were wrong down there. **The premise of the breakpoints was
  backwards**: the note read "a date and a stage compress better than a company
  name", and a date in tabular mono and a stage in a fixed-padding pill are the
  two things on that table that cannot compress at all — squeezed, `20 Mar`
  broke across two lines and the Negotiation pill overran its cell by 13px and
  drew a trailing ellipsis beside itself. A company name is the one column that
  degrades gracefully, on an ellipsis with a `title`. The name gives up the
  width now. Below 1100 **TYPE is dropped** — by losing its track width, not
  its place in the grid, per the note already in that block — which buys back
  the 80px the date and the pill need. Measured after: every column one line
  with zero overflow at 1000, 1200, 1340 and 1440.

  **AND THE COMPANY COLUMN HAD NO FLOOR, which is the one a width sweep cannot
  catch.** It is `minmax(0, 1fr)`, so every pixel the other seven columns keep
  comes out of the name until there is nothing left of it — and a `1fr` track
  shrinks to zero without ever reporting overflow, which is exactly what the
  sweep was looking for. The sidebar is a fixed 240px at every width, so an
  860px window leaves the table 578px, seven fixed columns took 570 of them,
  and the account name rendered in **36px**: "K." with an ellipsis, and the
  COMPANY and AMOUNT headings touching each other.

  Columns now go in order of what they are worth at a glance, on a three-rung
  ladder: TYPE and LAST TOUCH below 1100 (a day count the finding underneath
  already states in words), and STAGE below 920, keeping FORECAST because that
  is the one the product argues about. **Five columns and a readable company
  name beats eight columns and "K."** Measured, company column at each width:
  1440 · 398 · 1200 · 222 · 1100 · 332 · 1000 · 232 · 900 · 246 · 860 · 206 ·
  820 · 166 — every one holding a full account name or truncating on a word
  rather than on a letter, with zero overflow from 820 to 1680.

  **The comparison rail had the same class of bug in one value.**
  `.rail__label` capped labels at `104px` with a comment saying that is narrow
  enough that the closest pair, 20 Feb and 3 Mar, "cannot touch" — but the
  constraint is thirteen percent of the SCALE, and 104px is under that only
  while the rail is at least 800px wide. At 1100 the rail is about 620 and the
  same cap is seventeen percent: `14 Feb` ran 32px into `25 Feb`, and `20 Feb`
  into `3 Mar` — the exact pair the comment names. It is `min(104px, 11.5%)`
  now, which still resolves to the measured value on a wide window. **A limit
  that is really a proportion has to be written as one, or it is only correct
  at the width somebody happened to measure it at.**

  **9 · "DESIGN TOKENS" IS OUT OF THE SETTINGS MENU.** It was the last of the
  Phase 37 class still standing — the product explaining its own construction
  inside its own chrome — and it was the clearest instance of it, because
  `/tokens` opens by announcing **DEVELOPMENT TOOL · NOT A SCREEN IN THE
  PROTOTYPE**. A settings menu that offers Priya a page whose first line tells
  her she is not its reader is a menu item that cannot be right. The route
  still resolves at `#/tokens` for anyone working on the system; it has simply
  stopped being advertised to the person using the product.

  **10 · COMMIT AT RISK: SIX FIGURES INSIDE THREE PARAGRAPHS.** The panel
  carried the Commit total, the deal count, three test counts and three book
  figures, every one of them set mid-sentence — so reading any single number
  meant reading a sentence to the end, on the panel a manager is going to quote
  from in a meeting ten minutes later. And the two columns were siblings
  assigned explicit `grid-row`s with the right-hand paragraph pinned
  `align-self: end` against the figure, so it began at a height nothing else on
  the panel shared and its rule landed 20px off the bar opposite.

  **The title heads the panel now rather than the left half**, and each side is
  one stack, so both start level under it and neither can drift. Prose survives
  where prose is the argument — the nine o'clock line, and the sentence about
  finding out in the last fortnight — and everything that is a figure became
  the label/figure row this system already uses in the record panel and the
  team's completeness block: name left, mono right, hairline between. No tiles.

  It also settles a line that read as an arithmetic error: "2 of them meet at
  least one test: 2 with a signal nobody has decided about, 2 with nothing in
  the diary" is correct — a deal can meet both — but nobody reads it that way.
  Two rows under one stated total say the same thing and cannot be misread.

  **AND THE NARROW BREAKPOINT HAD TO BE TOLD.** `@media (max-width: 1100px)`
  collapses this panel to one column, and the two new stacks still carried
  `grid-column` 1 and 2 from the base rule — **`grid-column: 2` against a
  one-track template does not fold, it creates an implicit second track.** The
  template resolved to `0px 630px`: the left stack got ZERO width, its heading
  and basis line set one word per line, and the hero figure, which cannot
  shrink, overflowed its own track and printed straight through the paragraph
  beside it. Any rule that places a child by column has to be undone in the
  breakpoint that removes the column.

  **THE SPECIMEN SHEET WAS MEASURING NOTHING, and this is the one to remember.**
  `/tokens` computes contrast at render time specifically so the ratios are not
  asserted — and `luminance()` parsed `#FFF` as a 24-bit integer, giving
  rgb(0, 15, 255). **Every ratio on the page was wrong**, with `--ink` reading
  **2.1:1**. Phase 30 introduced it by authoring `--paper` as a shorthand.
  Expanding it first is the whole fix, and the page now reads **17.5 · 7.6 ·
  5.4** — the figures this file has been quoting since Phase 30, which is how
  we know they were right when they were measured and the meter broke after.
  **A number a page computes is not a verified number.**

  **One change tried and reverted, stated because the reasoning is the useful
  part.** `Filter rows` on the pipeline toolbar is the only control on a bar of
  eleven chips with no border, in the same muted grey as the group labels that
  are not controls. Giving it the chips' shape adds 26px, which wraps the TYPE
  group onto a second line and doubles the toolbar's height — the exact
  regression Phase 35 fixed with `nowrap`. It takes ink instead, which
  separates it from the labels and costs no width.

  Verified: typecheck clean; a geometry sweep over all thirteen product routes
  returns **0 overlaps, 0 horizontal overflow, 0 empty text nodes** that are not
  CSS-drawn marks; the capture screen measured at 800 / 900 / 1000 / 1200; the
  guided tour driven from the opening card to step 1 with the card still on
  `--chrome` and the phone clear of it; standalone rebuilt at 674 kB and
  `docs/index.html` with it.

- **Phase 40 · NO EM DASHES IN THE COPY.** The em dash used as a dramatic pause
  is the most recognisable tell that a sentence was machine-written, and this
  prototype was full of them. Every one has been removed from what a reader
  sees: **166 in rendered strings across 21 files, and the shipped bundle now
  greps to zero.**

  **The replacements are per instance, not a substitution.** A blind swap to
  commas produces worse prose than the dashes did. Each case took the punctuation
  its sentence actually wanted, and they fell into four groups:

  - **Separators in titles and subjects** took a colon. Calendar entries
    ("Anvaya / Sundaram: discovery"), email subjects ("Depots three and four:
    next steps"), and the 22 opportunity names ("Sundaram Logistics: Observe").
  - **Transcript verbatim became sentences**, because people speak in them.
    "It breaks silently, the job reports success" is now two sentences. This is
    the group to be most careful with, since the words are testimony.
  - **CRM contact-role values took parentheses**: "Ravi Menon (Champion)". A
    real CRM field would not use a dash there.
  - **Prose took a full stop, a comma or a colon**, whichever the clause wanted.

  **TWO USES WERE NOT COPY AT ALL and are now drawn in CSS.** The consequence
  list bullet and the tour card's collapse control were both literal em-dash
  characters in the markup. Neither is text: one is a bullet, one is a minimise
  affordance. Drawing them removes two characters a screen reader had to be told
  to ignore, and it means a sweep for em dashes returns only actual copy.

  The consequence mark needed care. `.consequence` is a grid with a 12px marker
  column, so a 1px-tall box lands hard against the top of the row, and it has to
  sit at the optical middle of the FIRST line rather than centred in the row,
  which would drift downwards as a sentence wraps to two and three lines. It is
  computed as half a line box from the same two tokens the text uses. Measured
  across all eleven rows: 1px off centre.

  **THE RENAME BROKE A PARSER, and this is the thing to check first next time.**
  `CrmRecord` displayed the account with `deal.name.split(" — ")[0]`. Renaming
  22 deals from "X — Observe" to "X: Observe" left that split matching nothing,
  so the panel would have read "Opportunity · Sundaram Logistics: Observe". A
  copy change is a data change when any code parses the string.

  **The byte-identical verbatims were re-verified, not assumed.** Three quotes
  exist in more than one fixture: the 00:31:47 Sundaram line (transcript and
  signal evidence), the Arka Datamark line (transcript and signal evidence), and
  the 12 January internal-build line (transcript and retrieved facts). Every
  replacement was applied across the whole of `src` rather than file by file, so
  duplicates could not drift, and all three were checked afterwards.

  **EN DASHES SURVIVE AND SHOULD.** Eight remain, all of them ranges: "8 Jan –
  20 Feb", "21 Feb – 17 Mar", "0–100". A range en dash is correct typography and
  reads as nothing but a range. It is not the tell.

  **What was deliberately left.** 251 em dashes in code comments and 308 in this
  file. Neither renders, and rewriting the reasoning attached to the code is a
  much larger edit with a real risk of losing the argument in the process. If a
  reviewer reading the source is a concern, the comments are the next pass, and
  this file is the one after that.

  Verified: a walk of every text node on all twelve routes returns zero em
  dashes; the standalone bundle greps to zero; typecheck clean; the guided tour
  unchanged end to end.

- **Phase 39 — THE SIGNAL LEDGER GOES, AND THE STAT TILES GET AN EDGE.**

  **The ledger is removed, and it had two renderings, not one.** The visible one
  was the three-row block in the sidebar — signals shown, useful to you,
  dismissed. The second was on the correction screen under "Since you started
  using this", which is where Phase 7 originally put it before Phase 8 lifted a
  copy into the shell. A `tsc` error found the second one after the first was
  removed; a grep had missed it.

  **Four things went with it, and each was only ever there to serve it:**
  - the `weekOne` flag in `AppShell`, which zeroed the counts on
    `/rep/coldstart` so the sidebar did not read 24 / 21 / 3 beside a screen
    saying there is no history yet. **`AppShell` no longer reads app state at
    all** — it takes a persona and a route and renders chrome;
  - `store.ledger` in `AppState`, which nothing consumed once both renderings
    were gone, and the `SIGNAL_LEDGER` import that fed it;
  - two sentences that pointed at something no longer on screen: the cold
    start's "The ledger in the sidebar starts at zero and counts up from real
    use", and the correction's "…and the ledger on the left has moved";
  - 124 lines of `.trust` and `.ledger` CSS across `ledger.css` and
    `screens.css`.

  **`SIGNAL_LEDGER` SURVIVES IN ONE PLACE, deliberately.** `Comparison.tsx`
  reads it for the line "Across Priya's book so far: 24 signals shown, 21 she
  confirmed were worth reading." That is a sentence making a precision argument,
  not the ledger component, and deleting it would remove a claim rather than a
  panel. If the ledger is ever meant to be gone in the fullest sense, that line
  is the last thing to remove.

  **A NOTE ON HOW THE CSS WAS REMOVED, because the first attempt was wrong.** A
  script that parsed selector lists to strip `.trust` and `.ledger` from shared
  rules **split comment prose on its commas** and turned sentences into
  selectors — `/* The trust ledger. Label and figure on one line,` became a rule
  head. The build still passed, because CSS parsers discard what they cannot
  read. It was reverted and done with literal, verified string replacements
  instead. **A CSS edit that survives `vite build` has not been checked**; brace
  balance and the diff itself are the check.

  **THE STAT TILES WERE WHITE PANELS ON A WHITE BAND**, which is the whole
  diagnosis of why they read as weak. `.band` is `--paper`, so three `--paper`
  tiles on it had no fill difference against their own ground, and a 10%-alpha
  hairline plus a single-layer shadow were carrying the entire job. Every other
  panel in the system reads because it sits on `--canvas`; these had nothing to
  sit against.

  The fix is not a heavier tile but one fewer object: **the strip is the panel
  and the tiles are cells in it.** One border instead of three, hairline
  dividers between the figures, and equal columns from `1fr` tracks — so
  `₹11.2Cr` and `3` occupy the same width. Phase 34 wanted that ("they are a
  set and they measure the same book, so they share a width") and got it with a
  `min-width` the widest cell then overran. Measured after: 128 · 128 · 128.

  Two deliberate deviations, both stated. The outer edge is `--rule-column`
  rather than `--rule-hair`, because the Cockpit panel recipe assumes a panel on
  `--canvas` and this one is on `--paper` — a border nobody can see is the bug
  being fixed. And the interior rules are not the column rules the system bans:
  that ban is about ruled TABLES, where padding and alignment already hold
  columns apart over many rows. Two figures side by side in one strip have no
  rows to be held apart by.

  **What the removal cost, stated rather than hidden.** Priya has one section,
  so her sidebar is now Signal, a gap, and the pinned account block. That is the
  conventional shape — nav at the top, account at the foot — but it is more
  empty than Phase 19 left it, and Phase 19's own lesson was that a sidebar
  carrying less information than the space it occupies is the thing to fix. If
  anything is ever added back there, that is the reasoning to weigh it against.

  Verified: standalone rebuilt at 673 kB and driven from `file://`; the guided
  tour unchanged end to end; brace balance clean in both stylesheets; CSS 150.2
  → 149.8 kB.

- **Phase 38 — THE GUIDED TOUR.** The seven steps already existed and almost
  nobody met them in order, because the only way in was an underlined text link
  in the sidebar foot labelled "Walk through the story". A reviewer opening the
  file landed on Priya's phone at 4:47 on a Friday with no counter, no narration
  and no account of why that screen was first. **A walkthrough nobody starts is
  a walkthrough that does not exist.**

  **AN OPENING CARD, once, on arrival.** It states the deal, the amount and the
  nine weeks, lists the seven step labels, and offers two answers at the same
  weight of legibility: *Start the guided tour* or *Explore on your own*. The
  labels are listed rather than counted — "seven steps" is a length, the labels
  are a shape, and someone deciding whether to spend three minutes is deciding
  about the shape.

  **IT IS GATED ON THE HASH THE PAGE LOADED WITH, read once at mount rather than
  on the live hash.** A deep link is somebody stating where they are going — the
  deck links, a pasted `#/manager/queue`, a screenshot run — and a modal in
  front of that is the presentation layer overriding an explicit instruction,
  which is the exact failure the tour exists to avoid. Verified on genuine cold
  loads (`about:blank` first, because a hash-only change is a same-document
  navigation and does not remount): the two deep links raise nothing, `#/` and a
  bare load raise the card.

  **THE TOUR IS A CORNER CARD, NOT A BAR — and the first attempt at this phase
  got that wrong.** It shipped as a full-width 122px dark band across the bottom,
  which is not a presentation layer over the product, it is a wall in front of
  it: it cut every screen off at the bottom, spent 1440px carrying two lines of
  text, and pushed its own seven-step navigation to the extreme bottom edge of
  the viewport at 11px in muted grey — the least legible position in a browser
  window. "The navigation almost looks invisible" was a complaint about POSITION
  as much as about contrast, and both halves are fixed by the same move.

  A 440px card in the bottom-right corner takes about a quarter of the width, so
  the product sits BESIDE it rather than under it — and because the card is
  small, everything in it can be full strength: the counter, the label, the
  sentence, and seven numbered steps at a size worth reading.

  **IT STAYS DARK.** `--chrome` is the one thing separating the tour from the
  product it narrates, and a white panel floating over white panels would read as
  a screen the product owns. This and the device staging area remain the only
  two dark surfaces in the system. It carries a `--chrome-rule` hairline for ONE
  screen: on the capture step it floats over the staging area, which is the same
  `--chrome`, and a dark card on a dark ground with only a shadow between them
  reads as a hole rather than an object.

  **AND IT COLLAPSES.** The honest answer to "it blocks the interface" is not
  only a smaller card but a way to put it away WITHOUT losing your place, so it
  folds to a pill carrying the step count and the reservation drops from 200px to
  64px. Nothing about the tour ends; the narration stops taking up room.

  **THE CARD SPENDS NO ACCENT AT ALL.** Progress is a diagnosis and rule 1
  reserves the accent for where you can act, so on `--chrome` the visited steps
  and the primary control take light fills instead — measured, zero instances of
  `rgb(13 92 99)` anywhere in the card. The accent appears once in the whole
  feature, on *Start the guided tour*, which is genuinely an action. Same
  reasoning that keeps the manager queue at zero. Contrast on `--chrome`: label
  15.2, note / counter / Exit / unvisited step all 6.2.

  **THE CARD IS A FIXED 219px, and the notes are written to it.** It is
  `position: fixed` with the screen reserving its height, so a card that changes
  height between steps either covers content on the tall steps or leaves a band
  of ground on the short ones — the same question Phase 34 settled for the
  masthead after measuring seven heights across twelve routes. `.tour__note`
  reserves three lines whether it needs them or not, and every note in `tour.ts`
  is written to fit three at 440px. The last step's note is written to TWO,
  because its handoff line takes the third. **Edit a note past its line count and
  the reservation is wrong.**

  **THE CAPTURE STEP IS THE ONE SCREEN A CORNER CARD CAN GENUINELY COVER**, and
  it needed two rules of its own. Everywhere else the content is full-width and
  scrolls, so the card sits over ground the viewer can move; the capture step is
  a fixed 390px frame CENTRED in its region, and a centred object cannot be
  scrolled out from under anything — the card overlapped it by ~58px. Reserving
  the card's width on `.shell__centered` shifts the phone left and clears it by
  161px, which is also the right composition while something narrates beside it.
  The second rule is the opposite: that region reserves NO bottom padding,
  because `.shell__centered` paints the dark staging area and the reservation
  sits outside it, so 200px of padding put a band of `--canvas` under a dark
  region that is supposed to run to the bottom of the window.

  **THE DEVICE ALSO GOT ITS HEIGHT BACK.** Under the full-width bar the phone
  had to give up 180px of viewport because the bar ran underneath it. A corner
  card does not touch a centred frame, so the cap is back to the top bar alone.

  **The last step keeps its own label and sentence.** Replacing them with a
  completion card would have meant the one screen showing the product being
  wrong is the one screen the tour never narrates. The handoff is appended, not
  substituted — and *Exit* mid-tour leaves you where you stand while *Explore on
  your own* on the last step walks you to the pipeline. Two different intentions,
  two different results.

  **An unknown address now resolves to `/rep/pipeline`, not to the tour's first
  step.** It used to land on the tour path without starting the tour, which is
  how a reviewer ended up on a phone screen with no explanation in the first
  place.

  Prose lives in `src/data/tour.ts` — the rule every other screen already
  follows. **This is the one place in the build where copy addresses a
  REVIEWER**, and the Phase 37 constraint holds precisely because the tour is
  not inside the product: turn it off and every sentence in that file leaves the
  screen along with the counter and the arrow keys. The notes still describe the
  DEAL, never the design.

  Also: the sidebar entry reads as a control rather than an underlined link
  (`Guided tour · 7 steps`), since that link is the reason the tour went unfound;
  the profile menu's item is relabelled to match; the overlay renders OUTSIDE
  `AppShell`, because `position: fixed` resolves against the nearest transformed
  ancestor and the screen wrapper animates on every navigation.

  Verified by driving the real browser: start → step 1, six Nexts → step 7 with
  the button relabelled, a track click → step 4, collapse → pill → re-expand,
  finish → `/rep/pipeline` with the card gone. Measured across 1280, 1440 and
  1680: card height a constant **219** on all seven steps, every note at exactly
  three rendered lines, and **no step on any width has content under the card** —
  worst clearance 21px. `prefers-reduced-motion: reduce` returns **0** running
  animations with the card up and with the card entering. Standalone rebuilt at
  676 kB and driven end to end from `file://` in an isolated directory — no
  runtime errors, fonts resolved.

  **ONE FALSE POSITIVE WORTH RECORDING, because the detector will be reused.**
  The coverage sweep first reported the disclosure screen's last consequence line
  buried 50px under the card at 1280. It is not: that element sits inside a
  COLLAPSED `option__reveal`, whose grid wrapper is `overflow: hidden` at zero
  height. **A child of a clipped zero-height box still reports a full
  `getBoundingClientRect()`**, so any geometry sweep over `getBoundingClientRect`
  has to walk the ancestor chain and skip anything a collapsed ancestor has
  clipped away. With that filter the sweep is clean.

- **Phase 37 — INDIA, AND THE PRODUCT STOPS EXPLAINING ITSELF.**

  **The prototype was arguing its own design inside its own chrome.** A manager
  opening his team screen was told, in a panel, that there is deliberately no VP
  roll-up above him and why aggregating eight reps would turn a decision queue
  into a reporting surface. That is a design rationale addressed to a reviewer,
  not a sentence a user needs, and there were a dozen more like it. The test
  applied to every line: **would a real user of this product need to read this,
  or is it defending a decision to someone evaluating the design?**

  Removed outright: the team scope essay; "It is five because ten minutes is
  five, not because five is all that fired"; "which is what taking a signal on
  means"; "Same component, same weight, same receipt as every other signal";
  "Corrections that go nowhere are how a product teaches its users to stop
  correcting it…"; "A signal we are unsure about costs you more to read than it
  costs us to withhold"; "If the middle line stops moving, the product has
  stopped being worth reading…"; the cold start's arithmetic-rather-than-modesty
  paragraph; "This is a narrative comparison, not a screen in the product"; and
  the capture screen's "This happens in a car park between calls".

  Compressed rather than cut, because the FACT was needed even though the essay
  was not: the week panel's privacy note is now **"Only you can see this."**;
  the CRM panel opened with three sentences narrating what the rows underneath
  already show with their own stamps and controls, and keeps only the one thing
  the rows cannot say for themselves — what happens when Signal and a person
  disagree.

  **The cold start also moved from third person to second.** It described what
  the product did for Priya; it is a screen Priya is looking at.

  **THE WORLD IS NOW INDIAN.** Anvaya Observe sells to Sundaram Logistics; Priya
  Raghavan reports to Rohit Deshpande; the economic buyer who names the
  competitor is Shalini Verma. Every rep, contact, account and competitor was
  remapped, ordered longest-first and word-boundary anchored so a two-word name
  was never half-replaced. The residency conversation is DPDP and Mumbai rather
  than GDPR and Frankfurt, because that is the question an Indian buyer actually
  asks.

  **Money is rupees, at a factor of exactly 100, and the factor is the
  decision.** Every ratio in this model is load-bearing and already verified —
  96,00,000 closed-won plus 1,38,00,000 in Commit is 2,34,00,000 against a
  2,25,00,000 quota, which is the 104% Crystal prints, and the payout arithmetic
  runs off the same figures. An exchange rate would have produced
  61,17,431-shaped numbers and forced every one of those checks to be redone. A
  factor of 100 keeps every digit, ratio and percentage exactly as verified and
  lands on realistic Indian enterprise values: a ₹72,00,000 deal, a ₹2.25 crore
  quarterly quota, an ₹18 crore team number.

  `formatMoney` uses `en-IN` grouping, so figures read in lakhs and crores
  rather than as a foreign document with a rupee sign on it. `formatMoneyCompact`
  is L and Cr, not K and M.

  **Three visual fixes alongside it:**
  - **A disabled button looked pressable.** `.btn:disabled` changed the text
    colour and the cursor and nothing else, so a disabled primary kept the
    accent fill AND its hover and press states — it darkened on hover and scaled
    on click while refusing to do anything. The accent means "you can act here".
    The hover and press rules are now *guarded* rather than overridden, because
    an override that has to win a specificity race is the next bug.
  - **The stat tiles** had label and figure both right-aligned, which left a
    ragged left edge inside every tile and stranded the single-digit counts
    against the far side of a 132px box. A stat reads label-then-figure down one
    left edge.
  - **A doubled rule**, found by a detector that looks for two painted
    horizontal edges within 26px of each other over the same span:
    `.crm__divide` drew the strong rule dividing what a person wrote from what
    Signal wrote, and the row underneath then drew its own hairline 8px lower.
    Anything supplying its own separator takes the following row's border with
    it.

- **Phase 35 — THE EDGES: stale Ledger rules, found by geometry.**

  Review found text sitting on panel borders across several screens. Every
  instance traced to one root cause, and it is the thing to check first the
  next time anything moves onto a panel:

  **A `:first-child` THAT ZEROES `padding-top` IS ONLY CORRECT WHILE ITS PARENT
  SUPPLIES THAT PADDING.** Under Ledger there were no panels — `.queue__row`,
  `.option`, `.payback__section` and `.correction__section` were rows on one
  continuous sheet, separated by a top border, so the first of each dropped its
  border *and* its top padding because the sheet's padding was already there.
  Phase 30 turned all four into panels and left the rules alone. Every one of
  them had been opening with its first line flush against its own top edge ever
  since. Four screens, one rule shape.

  **Two panels were rendering exactly flush.** `.atrisk` ended with no bottom
  margin and `.queue__row` begins with no top margin, so the at-risk panel and
  the first queue row shared an edge — two shadowed white panels reading as one
  panel with a line through it. Measured: `.atrisk` bottom 458, `.queue__row`
  top 458.

  **A class name doing two jobs.** `.queue__body` is both the queue SCREEN's
  content container (declared alongside `.team__body`, `.correction__body`,
  `.compare__body`) and the right-hand column inside a queue ROW. The screen
  rule is dead — the queue's root carries its own padding — but it still
  matched the row's column and gave every row 32px of top padding and **64px of
  dead space at its foot**. That was the empty band under the evidence.

  **Two bugs padding could never have fixed, both worth remembering:**
  - `.clock__caption` is `position: absolute; bottom: 0`, and an absolutely
    positioned box resolves its offsets against the containing block's PADDING
    BOX. `bottom: 0` pins it to the inner edge of the border however much
    padding the panel carries, so every attempt to give it room by growing the
    panel made the panel taller and left the caption where it was. The offset
    is the only thing that moves it.
  - Phase 34's `.clock { padding: var(--panel-pad-lg) }` **shorthand silently
    discarded** the longhand `padding-bottom` that had been reserving the
    caption's row. A padding shorthand drops every longhand set before it.

  **THE PIPELINE'S NAVIGATION WAS TWO INVISIBLE HIT REGIONS.** The row was one
  anchor to the deal with a second, unmarked `role="button"` wrapped around the
  WHOLE signal block — sentence, countdown and "+N more". Clicking the sentence
  went to the decision screen; clicking eight pixels above it went to the deal;
  nothing on screen said which was which. It was also invalid HTML.

  Now the row is a plain element, the company name is a real link to the deal,
  and **Decide is a real control on its own line** rather than a phrase tacked
  onto the end of a clamped sentence. The row still opens the deal on click,
  but only when the click did not land on an anchor. Verified by driving
  clicks: company → deal, Decide → decision, sentence/countdown/amount → deal,
  and two labelled keyboard stops per row instead of one row that did different
  things depending on where a mouse was.

  **The filter chips were sitting directly on `--canvas`**, which breaks the
  one rule the surface model rests on: the ground is never content. It also put
  three strips of three different backgrounds between the page title and the
  first row of data. It is a toolbar panel now, `flex-wrap: nowrap` on the bar
  and `wrap` inside the chips — the other way round pushed the filter control
  onto a line of its own and doubled the toolbar's height.

  **The guided tour was covering the product it was presenting.** `.tour` is
  `position: fixed; bottom: 0`, so it sat on top of the phone frame on the
  capture step and on the persona switch at the foot of the sidebar, on every
  step. The shell reserves the bar's height via `:has(> .tour)` rather than a
  class from React, so the reservation cannot fall out of sync with whether the
  bar is rendered. The device also caps its height against the viewport — it is
  a fixed 390 × 844 frame with its own internal scroll, so it can give height
  back without losing anything.

  Also: `.atrisk` padding was 24px top and 28px bottom, which is not a
  decision; the stat tiles were three different widths for one set of figures;
  the last row of a table ended on the panel border; and the Decide arrow moved
  to a `::after` so it stays out of the link's accessible name.

  **Measured after:** the geometry sweep that found all of this now returns
  clean on all twelve routes — no text within 10px of a panel edge, no panels
  closer than 8px, nothing clipped. Band heights 108 · 113 · 120. Accent per
  screen unchanged from Phase 34 on every route. Tour bar contrast measured on
  the dark surface: label 15.2, step counter 6.2, Exit 6.2 — all clear.
  Standalone rebuilt at 666 kB and verified from `file://`.

- **Phase 34 — PRODUCTION PASS: the account bar, and the type scale enforced.**
  No new argument and no data changes. This phase closes the gap between a
  prototype that makes its case and a product that looks like it shipped.

  **THE TOP BAR EXISTS NOW, and it reverses Phase 19's "there is no top bar at
  all".** The reversal is narrower than it sounds and Phase 19's reasoning
  survives: that decision was about NAVIGATION, and navigation is still
  entirely in the sidebar. What it did not account for is that an application
  has a second class of chrome — who you are signed in as, what has changed
  since you last looked, where settings live, and search that crosses the whole
  book rather than filtering one table. The top right corner of every screen
  was empty, and that was the loudest single tell that this was a prototype.

  The two edges now split by KIND: sidebar answers *where can I go*, top bar
  answers *who am I and what changed*.

  **Everything in it works on fixture data.** Search is global across the
  persona's book, matching account names AND contact names (because "the Shalini
  deal" is how a rep refers to Sundaram), with arrow-key navigation. The bell is
  derived from the same signals the screens render — there is no fixture file of
  notification strings, because a bell full of hand-written notices is the
  easiest thing in a prototype to fake and the easiest for a reviewer to catch.

  **Two bugs found by building it.** The bell first read the SEED data, so a
  signal Priya had just decided about still sat in it — the one surface that did
  not respond to using the product. It now takes the store's `resolveSignal`.
  And Rohit's bell read **16** over a screen headed **"5 deals need you"**; it
  now uses the queue's own cap and ordering key.

  **THE AVATAR IS NEUTRAL, NOT ACCENT.** The tinted version was the first pass
  and it raised the measured accent count on ALL TWELVE screens by one,
  including the two deliberately at zero. Phase 8 learned this exact lesson
  about the active nav item: persistent chrome is the most expensive possible
  place to spend a rationed colour. The unread badge is ink for the same
  reason — a count of things waiting is not a severity.

  **THE TYPE FINDING IS THE BIG ONE, and it was mechanical.** Live computed
  styles across the twelve routes showed **52 rendered type styles from an
  11-step scale**. The cause was singular: `font-size: var(--text-secondary)`
  sets a size and nothing else, so the element inherits whatever leading its
  nearest styled ancestor happens to have — and **200 of the 300 token
  font-size declarations in the codebase did exactly that**. 13px rendered at
  five different leadings, 11px at four leadings across three letter-spacings,
  mono 12.5px at five.

  Section 2 of the new stylesheet block binds 172 selectors to their token's own
  line-height and letter-spacing. The list is explicit because CSS cannot make a
  size token carry its pair automatically. **IF YOU ADD A RULE THAT SETS A
  `--text-*` SIZE, SET ITS LINE-HEIGHT ALONGSIDE IT OR ADD THE SELECTOR THERE.**
  Controls are deliberately excluded — buttons, chips, pills and nav items size
  themselves with padding, so binding a leading would change their box.

  **The masthead measured seven heights across twelve routes** (84 · 102 · 108 ·
  109 · 115 · 117 · 129), so the page header changed height on every navigation.
  It is now a fixed two-row block. `.band__sub` and `.band__lede` were also two
  names for one element, chosen per screen by whoever wrote it.

  **The flex bug worth remembering:** the supporting line was `flex: 0 0 100%` —
  the idiom for "break onto your own row" — and it had never worked on five
  screens, because **a max-width on a flex item clamps its hypothetical main
  size and line-breaking is decided from the clamped value.** The moment the
  line was capped at a reading measure it fit beside the title. Non-split bands
  are grid now, which decides placement from the template rather than the size.

  **Half-empty panels, three of them**, all the "narrow column on a wide canvas"
  the constraints ban by name: the at-risk panel, `/rep/week`, and the team
  scope note (which was also the only content in the product not on a panel).
  Each got a second column rather than wider prose — 74ch was already correct.

  **The team screen's sixteen accent instances are gone**, flagged twice in this
  log without being fixed. Every one was a real link so rule 1 held in letter,
  but a screen where the accent appears sixteen times has stopped marking
  anything. The links keep their affordance and lose the fill: ink with a
  hairline underline, going accent on hover and focus.

  Also: 162 off-grid spacing values moved onto the scale, and the two half-steps
  the system was already using thirty-eight times (2px, 6px) are now NAMED
  (`--space-0-5`, `--space-1-5`) rather than being exceptions; `--text-mono-lg`
  gained the leading and tracking it never had; mono stopped carrying three
  whole sentences about deadlines (it keeps `--time`, it loses the typeface);
  `.attainment__threshold-label` off `--ink-muted`; the compare panel's orphan
  trailing rule removed; `.rail__figure` to the display weight every other hero
  use has; and the pipeline's inline control relabelled **Filter rows**, because
  two controls twenty pixels apart both labelled Search is a reader discovering
  the difference by trying them.

  **Measured after** (live computed styles, all twelve routes): type styles
  **52 → 42**; band heights **7 → 3** (108 · 109 · 120, the last being a
  two-line lede); off-grid values **15 → 9**, all nine now the named half-steps;
  accent on `/manager/team` **16 → 0** and unchanged everywhere else. Reduced
  motion still returns **0** running animations. No horizontal overflow at 1280,
  1440 or 1680. Tab-driven focus check — the real one, using dispatched Tab
  presses rather than `.focus()`, which does not set `:focus-visible` — found
  one control without a ring, the search field, whose wrapper ring was
  `--accent-wash` at 3px and nearly invisible on white; it is `--accent-ring`
  now. Standalone rebuilt at 663 kB and verified from `file://` in an isolated
  directory.

- **Phase 33 — The CRM write stops being asserted.**

  **The panel was a screenshot of a mechanism.** Edit and Keep rendered as buttons with
  no handler while the reducer carried `acceptWrite` and `editWrite` that nothing ever
  dispatched. All six reducer actions are now live, and `useProposedWrites` — a hook
  nothing imported — is deleted.

  A row has three states, carried by the stamp's wording and one quiet caption, never by
  colour or a badge: **pending** ("written 20 Feb"), **kept** ("kept by you 20 Feb", and
  the Keep control disappears because a button that does the same thing twice teaches
  that nothing happened the first time), **edited** (inline input in place, the existing
  "edited by you" mark). `CrmFieldState` gained `writeId` so keep and edit hang on the
  real write rather than a synthesised key.

  **THE CONFLICT CASE — `CRM_CONFLICTS`.** The hardest question about CRM automation is
  what happens when the product wants to write a field a person already filled in. On
  Sundaram, Priya typed a Next Step on 18 February; the 20 February call produced a
  different one. Neither is wrong and the product cannot tell which she means, so the
  rep's value holds the row stamped "you wrote this" and Signal's sits underneath,
  stamped with the call it came from, unapplied, with Keep this instead / Dismiss.

  The 20 Feb `next_step` row was removed from `ROWS` — a field cannot be both applied and
  pending. **The stamp follows the value, not the row:** keeping the suggestion moves the
  date to the call's, because leaving it on the rep's date would credit her with a
  sentence she did not write.

  **One conflict, deliberately.** This answers a question; it is not a general merge
  system. Four unresolved fields would be an inbox, and an inbox is the thing the rep
  already ignores.

  Also: the positive half of the rule moved to the top of the panel, where a reviewer
  scanning downwards meets it before the mechanism; the cold start finally has an entry
  point at the foot of `/rep/week`; and `.week__row-open` left the accent (23 rows each
  ending in an accent link is Phase 29's "colour marks everything" problem again).

  Measured after: accent per screen — deal 4 · week 1 · coldstart 0 · queue 7 · pipeline
  11 · team 16. Contrast unchanged at 17.5 · 7.6 · 5.4. No new tokens (167). The only
  radius added is `--radius-md` on the inline input, which is a control.

- **Phase 32 — `/thinking` removed.** The five documentation routes built in Phase 31
  were a mistake and are gone. A product does not explain itself to its own user inside
  its own navigation, and five essay routes sitting beside Pipeline and Queue made the
  build read as a design deck wearing an application's chrome.

  **The prose survives at `docs/thinking.md`** — plain markdown, five sections, never
  imported, never in the build. That is where an argument about a product belongs.

  Reverted: `src/screens/Thinking.tsx` and `src/data/thinking.ts` deleted; the two Route
  members, the parser branch, the two switch cases and the import out of `App.tsx`; the
  THINKING block, the `THINKING_PAGES` import and the `inThinking` conditional out of
  `AppShell.tsx`, so Signal carries `aria-current="page"` unconditionally again; 275
  lines of `.think__*` and `.sidebar__thinking` CSS out of `ledger.css`; the tour back to
  its six original steps.

  **NOTE FOR ANYONE DIFFING THIS.** The repository has a `.git` directory with **zero
  commits and zero tracked files**, so there was no pre-W1 baseline to diff against and
  the revert was performed by hand against the Phase 31 change list. Worth fixing before
  the next phase — an initial commit costs nothing and makes exactly this operation
  checkable.

  Two cross-links died with the pages and were removed rather than repointed: the team
  screen's link to `/thinking/scope` (the sentence it sat on is Phase 31's W8 and stays)
  and the cold start's link to `/thinking/assumptions`. **The cold start now has no entry
  point in the UI** and is reachable only at `#/rep/coldstart`.

- **Phase 31 — The written argument, the follow-up, and the forecast half.** Eight work
  items against the take-home brief's five questions. No new dependencies, no new colour
  tokens, no fork of the Receipt.

  **`/thinking` is the headline change.** The brief asks five questions in prose and the
  prototype answered roughly one, by being itself. Five routes plus a landing —
  `problem`, `assumptions`, `scope`, `ai`, `tradeoffs` — in the product's own type
  system, under a quiet sidebar heading shown to BOTH personas, and as the last step of
  the guided tour. Prose lives in `src/data/thinking.ts`, not in JSX, same rule as every
  other screen; the landing derives its summaries from the pages so the two cannot drift.

  Figures inside `[[double brackets]]` render mono with tabular numerals. Marked rather
  than interpolated, because a sentence assembled by concatenation is a sentence nobody
  can read while writing it.

  **The panel IS the column.** First pass left the prose pages at the full `--measure`,
  which produced a 1560px white field holding a 74ch paragraph — the "narrow column on a
  wide canvas" the system bans. Panels now cap at the prose measure and only `/scope`
  opts out, because two columns of equal weight genuinely need the width. Same fix
  applied to the cold start's wide panel and to `.team__scope`, where capping the
  paragraph instead of its container centred the line in the middle of the page.

  **`#/rep/followup/:callId`** gives the brief's loudest rep pain its own screen.
  Paragraph left, its receipt right. `MERIDIAN_DRAFT_SOURCES` holds SEGMENT IDS ONLY and
  `getEvidenceForSegment` builds the receipt from the transcript at render time, so a
  paragraph cannot cite a sentence the recording does not contain. The fourth paragraph
  cites `seg-01-04` from **12 January**, six weeks before the call — retrieval doing
  something Priya could not, which is a narrower and more defensible claim than "AI
  writes your email".

  **ONE receipt per paragraph, and the reason is the accent budget.** Paragraphs two and
  three each make a second claim from a second line; both sit inside the cited segment's
  own ±3 expansion, so nothing is lost. Citing both outright put SIX `receipt__expand`
  links on one screen, measured — six instances of the accent where the screen should
  carry one action.

  **`getForecastAtRisk` — and the denominator is the interesting decision.**
  `TEAM_FORECAST.currentForecast` (₹16.4 crore) is an authored team figure covering reps whose
  books this prototype does not model; commit summed from the deal fixtures is
  **₹4.13 crore** across 8 owners. Dividing one by the other would give a bar whose two ends
  came from different places. So the bar is ₹1 crore of ₹4.13 crore both counted, and the
  authored line renders underneath clearly labelled as a different population.

  **THE BAR TAKES INK, NOT THE ACCENT**, and that is deliberate. The accent marks where
  you can act; this is a diagnosis. A teal bar that grows as things get worse is a
  traffic light with one bulb.

  **Measured, not asserted** (live computed styles over CDP, all six new routes):
  accent per screen — `/thinking` 0 · each thinking page 1 · `/rep/coldstart` 1 ·
  `/rep/followup` 5 (four of them the reused Receipt's expand link, plus Send).
  Contrast re-read off `/tokens` after the hierarchy pass: **17.5 · 7.6 · 5.4**,
  unchanged, nothing below 4.5:1. Tab-driven focus check: every distinct control on the
  new screens resolves a visible ring.

  **The hierarchy pass caught one real bug.** Separating the pipeline's two groups with
  `padding-top` + `--rule-strong` INSIDE the second panel drew an empty white strip above
  "Everything else" that read as a rendering fault. Two panels are already separate
  objects — the separation is ground (`gap: --space-12`), and the second group's label
  goes muted. Same trap as Phase 30's `.fields`.

  Also: team attainment to `--text-mono-lg` and full ink (NOT `--text-stat`, which made a
  percentage the loudest thing on a row whose subject is a person's name, on a screen
  that is explicitly not a leaderboard); the open-deal count back to muted; queue amount
  to `--text-stat`, countdown to `--text-lede`, supporting prose down a step, rows 32px
  apart.

  **Tour reordered**: `/compare` moves from last to fourth, because reviewers skim and
  26-days-against-5 is the argument. Ends on `/thinking`.

  **KNOWN TENSION, stated rather than hidden.** The source prompt for this phase asserted
  "0px radius on everything structural" and "the accent appears at most once per screen".
  Both describe **Ledger (Phase 19)**, which Phase 30 deliberately reversed. New surfaces
  therefore use the existing 8px panel treatment — the prompt's own "reuse existing
  tokens and components" rule decides it, and 0px panels beside 8px ones would be the
  visible regression. The once-per-screen accent budget cannot hold on any screen with
  more than one Receipt, which was already true of `/manager/queue` (7) and
  `/rep/pipeline` (11) before this phase.

- **Phase 30 — COCKPIT: the design system swap.** No new screens, no data changes, no
  IA changes. The brief was to adapt this prototype's design system to the FinOps
  bill-verification cockpit's, and the whole of it lands in three files.

  **`tokens.css` was rewritten and it did most of the work**, because the "no component
  may contain a raw hex value" rule has actually been obeyed since Phase 0 — the audit
  found **zero** hex or rgb() outside the token layer across `ledger.css`,
  `screens.css` and `components.css`, and zero in any `.tsx`. Swapping a palette,
  three type families, a radius scale and an elevation model was therefore one file
  plus a structural section, not a rewrite. That is the payoff for the discipline, and
  it is worth knowing before anyone proposes relaxing it.

  One genuine leak was found and fixed: `screens.css` still had
  `rgb(30 85 249 / 0)` in the threshold-ring keyframe — the pre-Ledger indigo,
  invisible because it was at zero alpha, and the last raw value in the CSS.

  **The structural layer is `ledger.css`'s final section, marked `PHASE 30 · COCKPIT`,
  not a fourth stylesheet.** The stylesheet order is load-bearing and stacking a fourth
  override layer on three is how the CSS got to 4,400 lines the first time. It is last
  in the last file, so it wins.

  **The inversion is the whole change.** Ledger: one warm sheet, no cards, structure
  from rules. Cockpit: a cool grey ground that is never content, white panels on it
  that always are. Every other decision follows — column rules come off the tables
  (the cockpit's own eight-column table has none), radius returns at 8/6/4, the
  two-column spine becomes ground, hover leaves the accent for `--row-hover`, and the
  sidebar goes white with a hairline edge.

  **Fonts had to be re-hosted, not re-linked.** The cockpit loads Schibsted Grotesk,
  Inter and IBM Plex Mono from Google Fonts. `everstage-signal.html` has to open from
  a USB stick, so the latin subsets were downloaded into `src/assets/fonts` and the
  standalone build inlines them as base64. Instrument Serif and JetBrains Mono are
  left on disk but no longer referenced. Standalone is now 612 kB, verified by loading
  it from an isolated directory over `file://`.

  **Two things were adopted in FORM and refused in SUBSTANCE, deliberately.** The
  cockpit's status pills carry hue — amber "Pending", green "Synced" — and its
  semantic palette is wired to state. This product's Stage and Forecast pills took the
  cockpit's *shape* (rounded, 11px medium, sentence case, room for a dot) and none of
  its *colour*: Commit is still weight and fill, never a hue, because it is a heavier
  commitment and not a worse one. `--success` / `--danger` are declared, and
  `.pill--dot` / `.pill--done` exist for genuine state, but nothing on a deal touches
  them. **If a future phase colour-codes a row by health, the swap has gone wrong.**

  **The bug the screenshots caught:** `.fields` is a top-level panel on the manager
  team screen and a block INSIDE the week panel on the rep's — one class, two
  contexts — so it rendered as a card in a card. Nested panels give their containment
  back; the rule is in the Cockpit section and the same trap applies to `.crm` and
  `.draft`, which both sit inside `.payback__section`.

  **Sticky headers and `overflow: hidden` do not mix.** The first pass clipped the
  pipeline panel to round its corners, which silently killed the sticky table header —
  an `overflow: hidden` ancestor becomes the sticky containing block. The panel does
  not clip; the group head above the table means the corners never needed it.

  `/tokens` was rewritten again, since a specimen sheet describing the previous
  direction is worse than none. Contrast measured live after the swap, all clearing
  4.5:1 on the panel: ink 17.5 · ink-secondary 7.6 · ink-muted 5.4.

- **Phase 29 — Conventional table and chart affordances.** The tables and charts kept the
  Ledger's rules and refused things every reader arrives expecting. That refusal was
  costing more than it bought.

  **Tables gained:** a sticky header (nineteen rows is enough to lose it), sortable
  columns with `aria-sort` and a caret, right-aligned numerics, and status pills on Stage
  and Forecast. Sorting defaults to null, meaning each group's own rule applies —
  time-to-act for "Needs you", close date for "Everything else" — and the rule line
  changes to "Sorted by the column you picked" the moment a header is clicked, because a
  table whose stated ordering no longer holds is worse than one that never claimed one.
  Stage and Forecast sort by **pipeline order, not alphabetically**; "discovery" before
  "negotiation" is an accident of the alphabet.

  **Pills carry weight, never a hue.** Outline by default, filled for Commit. That is the
  one refusal that stays, and it is the thesis rather than a style: **no red/amber/green,
  no health score, no colour-coded rows.** This product does not have a health score and
  must never look like it does.

  **Charts gained** a labelled y axis, hairline gridlines and a hover readout with a
  crosshair. Unlabelled ticks meant a reader could see the shape and not read a value off
  it, which is a chart asking to be taken on trust. Gridlines are solid, one shade off the
  sheet — dashing on a grid reads as a threshold when it is only a rule. Both markers stay
  directly labelled, so the tooltip enhances and never gates.

  **The line clamp bug worth remembering:** clamping `.pipeline__signal` to two lines for
  uniform row height silently ate the "goes to Rohit in N days" line underneath it. The
  clamp is on the SENTENCE only. A clamp that eats a deadline is worse than a ragged row.

- **Phase 28 — Manager scale and the manager deal view.**

  **The queue is capped at five, and the screen says why.** Four expanded cards works;
  forty does not, and Rohit with eight reps will have more than four flagged in a bad
  week. But the answer is not a queue that holds forty — that is a dashboard with extra
  steps and he is back to thirty seconds a deal. Selection uses the same `getTimeToAct`
  key as the rep pipeline, and the basis is printed under the header: *"Five that need a
  decision this week, ordered by how little time is left to act."* Without that line a cap
  looks like a limitation; with it, it is a decision.

  **`src/data/team-book.ts`** adds twelve flagged deals across the reps who had no book —
  Salas, Bergström, Lindqvist, Ferreira — in a spread of disclosure states. Deliberately
  ordinary, and the fixture makes that TRUE rather than asserting it: every one has a
  booked next meeting and a close date far enough out that its time-to-act sits below the
  four narrative deals. **The first pass got this wrong** — `deal-duncastle-ferreira`
  came out more urgent than everything, which pushed **Sundaram out of the top five** and
  put the most urgent deal on the screen inside a list headed "none urgent this week".
  Close dates were moved until the label was true.

  **The overflow list**: 36px rows, deal · rep · amount · status, expanding in place
  rather than navigating away. Navigating away to read a status is how a triage list
  becomes a filing cabinet.

  **`#/manager/deal/:dealId`.** Clicking a deal from the team view used to land Rohit on
  Priya's private screen — "Three things done while you were on other calls", her drafted
  email presented as his, Edit and Keep controls on her CRM writes. Same deal, different
  job. **Not present, and must stay absent:** the drafted follow-up, any Edit or Keep
  control, "Before your next call", and any sentence written in the second person to the
  rep. Every string was audited for that last one.

  It also fills a real gap: Rohit could not look at a deal that had NOT fired a signal,
  and any manager will want to. That state gets an empty state rather than a manufactured
  concern — the product's credibility rests on being willing to say nothing is wrong.

  **Two bugs the screenshots caught.** `getSignalById` and `getSignalsForDeal` searched
  only the narrative signal list, so every team-book row resolved to null and the overflow
  rendered as a heading above nothing. And a stored `managerSees` string built from
  `repId` rendered **"rep-nair is working this."** on the queue — the line is now
  derived from the rep's name at render time, so a fixture cannot put an id where a
  person should be.

- **Phase 27 — Rep view structure.** The page ran header → This Week → an expandable
  review panel → Needs you → Everything else → Held back, which with the panel open was
  three screens of scroll and pushed the table almost entirely below the fold.

  **Two tabs, split by JOB.** `#/rep/pipeline` and `#/rep/week`. "What do I do today" and
  "what did this thing do for me" are genuinely different tasks. **"Needs you" and
  "Everything else" stay together** — three of nineteen needing attention IS the argument
  of the pipeline screen, and tabbing them apart builds the alarm list this product exists
  to argue against.

  **Search** is Cmd+K opening an inline field at the head of the table, not a modal — a
  modal drops a scrim over the very rows you are narrowing. Matches company and contact
  names; Escape clears and closes; group headings carry the filtered count while active.

  **Filter chips**, three groups on one line, multi-select within a group and AND across
  them. An active chip carries the accent, because filtering is an action. No dropdowns,
  no date range, no sort control.

  **LAST EVENT is gone**, nine columns to eight. It duplicated LAST TOUCH, which says the
  same thing more usefully as a day count. **The rail leaves the pipeline but survives on
  the manager queue, the deal timeline and the comparison**, so the timestamp motif is
  still the system's — it just stops paying for itself twice on one table.

  **The row surfaces its most urgent signal** — shortest escalation window first, then
  earliest detection — rather than whatever sorted first in the array. Where a deal
  carries more than one, a quiet "+N more signal on this deal" says so.

  FINDING: **Sundaram is the only deal with more than one undecided signal.** It carries
  `buyer_absent` (120h) and `no_next_meeting` (168h), and now correctly surfaces
  `buyer_absent`. The brief expected its competitor signal to be the urgent one at 48
  hours, but that signal was decided on 20 February and under Phase 23's tiering it is
  120h, not 48 — it was reported by the champion, not the buyer. So the rule was worth
  implementing and it changes nothing visible on this fixture except the "+1 more" line.

- **Phase 26 — Make the CRM answer concrete.** The product claimed it wrote to the CRM
  and offered "Technical qualification answers logged" as evidence. A sales manager reads
  that and asks *which field* — because a longer notes field is exactly the artifact reps
  already produce and nobody reads. **The word "logged" no longer appears anywhere.**

  **Field-level writes.** `CrmWrite` — field, deal, call, before, after, written-at,
  edited-by-rep — authored per call in `src/data/crm-writes.ts`, ~75 records across all
  29 calls. Longer calls carry more. Review rows now read *"Next Step updated · Contact
  Roles +2 · Decision Criteria filled"*, and the descriptor is derived from the values so
  a write cannot describe itself as one thing and contain another.

  **The CRM record panel** (`CrmRecord`) replaces "Written to the CRM" on the deal view.
  The four refused fields sit at the top marked "yours", inert, carrying no control
  anywhere; a `--rule-strong` divides them from everything Signal wrote, each with its
  written date and an expandable before-value. `readOnly` is one prop rather than a second
  component, so the rep and manager views cannot drift into disagreeing about the record.
  Phase 28 mounts the read-only form on the manager deal view.

  **Completeness — and the one number the brief got wrong.** Next Step 19/19 was 6 ·
  Contact Roles 17/19 was 4 · Decision Criteria 15/19 was 3.

  The brief asked for **Competitor 19 of 19, was 2.** That would mean the product had
  invented competitors on fourteen deals where nobody named one — the exact over-claim
  this product refuses everywhere else, and the first thing a sceptical reviewer would
  catch. A competitor field should be filled where a competitor *exists*. On this book one
  was named on five deals, three of which were already recorded. So the row reads
  **"Competitor, where one was named · 5 of 5 · was 3"**, and the label carries its own
  denominator. It is a smaller number that survives being questioned.

  **The baseline is a rate, not a count.** It was measured on Priya's nineteen deals;
  summing that count across eight reps would produce a "before" larger than the book it
  describes. Team aggregation also skips reps with no modelled book, so the figure does
  not fall because of an absence in the fixture.

  **Still true and now provable:** Shalini Verma was never recorded as the economic
  buyer on Sundaram. Contact Roles completeness is not administrative trivia — it is the
  field that would have caught this, and it is what ties the operational half of the brief
  to the forecasting half.

- **Phase 25 — Two visuals.** Both follow the existing principle: each renders an absence
  or a distance, never a quantity.

  **§1 · The commission curve** shipped ahead of this phase — see its own entry. Two
  strokes, the kink marked rather than inflated, both payouts read off
  `getCommissionImpact`, and a zero-delta guard for deals outside Commit that the brief
  did not anticipate.

  **§2 · The escalation clock**, above the three options. A 120-hour window sitting
  inside a 25-day close: the escalation marker lands about nine percent along the track,
  which is the entire argument and is a thing "2 days remaining" cannot say. Full width
  of the options column on purpose — squeeze the track and the two spans stop being
  comparable.

  **THE ESCALATION MARKER IS THE ONE MARKER IN THE PRODUCT ALLOWED TO MOVE.** The
  attainment bar directly across from it takes an impulse and then refuses to shift,
  because her forecast does not change with her choice. The timing does. A screen where
  nothing ever moves teaches people nothing moves; the point is that exactly one thing
  does, and it is the honest one. Choosing "get Rohit in front of Shalini" walks the
  marker to today over 200ms and the caption becomes "escalates today"; dismissing fades
  it out to "closes — no escalation".

  **Two deliberate deviations from the brief, both stated:**
  - The span is solid `--time`, not `--time-wash`. The wash is 6% alpha, which is right
    behind text and invisible on a 4px bar — and this is a mark, not a highlight. Rule 2
    holds either way: the span is remaining time.
  - It transitions `left` rather than `transform`, the one exception to the
    transform-only rule in this system. A percentage `translateX` resolves against the
    element's own 2px width rather than the track's, so the compliant version needs a
    counter-scaled wrapper to say what a 200ms one-shot on two 2px elements says
    directly.

  The caption sits on its own reserved row. On the first pass it shared a line with the
  end labels and collided with "today" — which, given the whole point is that the window
  is short, happens exactly when it matters.

  Still refused, and they stay refused: pipeline by stage, team attainment ranking,
  precision over time, deal size distribution, win rate.

- **Phase 24 — The work it did for her.** The brief opens by saying reps spend their day
  on operational work that feels like reporting up rather than doing the job. The
  prototype answered that on one screen, for one deal, fourth in the flow. **THIS WEEK**
  now sits at the top of the pipeline, above "Needs you", deliberately: this is what the
  product DOES, and the risk signals underneath are what it NOTICES. Ordering them the
  other way round sells the wrong product.

  > 23 calls · 23 records written · 17 follow-ups drafted, 11 sent
  > About five and a half hours you did not spend on this.

  **Every figure is counted, not stored.** `getWeeklyWorkSummary(repId, now)` filters the
  seven days before NOW across the rep's book. A hardcoded "23 calls" is a marketing
  number and the first person to add a fixture and watch it not move would know.
  `src/data/week.ts` holds the twenty-one new calls and sixteen new drafts that make the
  counts real; Sundaram, Arka and Kaveri are untouched.

  **The hours figure is 5.5, not the 4 the brief's example showed.** The brief's own
  formula — 10 min per writeup, 6 min per draft — gives 23×10 + 17×6 = 332 minutes.
  The rates are named in `index.ts` so they are the thing to argue with.

  **New fields, and why each is separate.** `CallRecord.recordWrittenAt` is when the
  PRODUCT wrote the call up; `loggedNote` stays what the REP typed. The gap between the
  two columns is the whole documentation argument — on 20 February Priya logged nothing
  and the record was still written. `recordSummary` is the one-line CRM write shown in
  the review panel. `DraftEmail` gained `draftedAt`, `sentAt` and `editedByRep`.

  **The review panel is inline, never a modal**, grouped by day, newest first. Untouched
  records carry no marking at all, because untouched is the normal case; only "edited by
  you" is labelled. At its foot sits the boundary of the entire product, where she sees
  it weekly rather than only on one deal: *Stage, forecast, probability and close date
  were not touched on any of these. Those stay yours.*

  **Attendees on the twenty-one new calls are `rep-raghavan` alone.** Only three accounts
  have modelled contact rosters, and inventing sixteen accounts' worth of named people to
  pad a count would be the placeholder data this project refuses everywhere else. The
  summary counts calls and writeups; neither needs the roster.

  Also in this phase: the comparison rail moved 27 Feb → 25 Feb, so the verdict figure
  reads **26 days against 5**. It was the last screen still asserting the flat seven-day
  window Phase 23 replaced.

- **Phase 23 — Classification, ordering, tiered escalation.** From a sales manager's
  review. Three changes, and one thing the brief for it did not know.

  **`forecastCategory` already existed** on the `Deal` type and all 22 fixtures, already
  aligned to stage, Sundaram already `commit`. Only `dealType` was new. The fourth value
  stays `"closed"` rather than `"omitted"` — a closed deal is booked, not omitted.

  **The ordering rule is printed, not implied.** `getTimeToAct(deal)` = days to close,
  halved when nothing is booked, because a deal with an empty diary is further gone than
  its close date suggests. "Needs you" sorts ascending on it: **Konkan 5 · Sundaram 12
  · Arka 18**. A grouping nobody can explain reads as the designer picking favourites,
  which is what the old amount-descending order looked like.

  **Tiered escalation windows, keyed on WHO SPOKE.** The brief asserted Sundaram's
  competitor gets 48 hours because it came from Shalini, who signs. But
  `evidence.speaker` is **Ravi Menon** — Ravi is *reporting* Shalini. The rule as written
  keys on the speaker, so Sundaram is 120h. That is also the version the evidence
  supports: the recording has Ravi saying it, and "Shalini named a competitor" is Ravi's
  account of a conversation nobody recorded.

  **THE CLOCK RUNS FROM `detectedAt`, NOT FROM THE DECISION.** If it ran from the
  decision, deferring the decision would defer the escalation and "she can never push the
  window out" would be false.

  That change exposed a real fixture bug: Narmada's `chosenAt` (12 Feb) preceded its
  `detectedAt` (19 Feb) — Ananya decided about a signal a week before it existed. Detection
  moved to 12 Feb, which makes 12 Feb + 168h = 19 Feb, exactly the `escalatesOn` already
  in the fixture. It still auto-escalates, and now the order of events is possible.

  `applyTime` compares instants rather than calendar days, because a 48-hour window
  expiring at 13:31 has not expired at 09:00 that morning.

  **The 48-hour tier never fires in the fixtures.** No economic buyer is the speaker on
  any of the nine signals. The tier is defensible and a reviewer clicking through will
  not see it. Worth knowing before anyone claims it in a walkthrough.

- **Phase 23 — The commission curve.** Payout as a function of attainment, in the Crystal
  panel beneath the attainment bar. Hand-rolled SVG, no chart library. Two strokes for
  the function (`--ink-secondary` below the accelerator, `--ink` above), a dashed
  `--time` tie between the markers, two dots, one axis hairline. No gridlines, no legend,
  no axis titles, no fill, no gradient, no tooltip.

  **Every value derives from `getCommissionImpact`** — quota, both rates, the threshold,
  both attainments, both payouts. Nothing in the component restates a rate, so the curve
  cannot drift from the figures printed directly above it.

  **The kink is marked, not inflated.** 8% → 12% is a 1.5× slope change, which is a
  genuinely gentle angle; the honest way to make it legible is a threshold rule at 100%
  — the same device the attainment bar above already uses, in the same place — rather
  than cropping an axis to exaggerate the bend.

  **The fall traces the curve through the kink rather than cutting across it.** A
  straight chord between 72% and 104% passes within ~1px of the curve at this scale, so
  it would have rendered as a fuzzy doubled stroke instead of a connection.

  **Zero-delta guard.** A deal outside Commit does not move the forecast, so both
  markers resolve to the same coordinate. Arka is `best_case` and would have stacked
  two labels on one point and drawn a fall that does not exist. Below a one-dollar gap
  the second marker and the tie do not render, and the sentence beneath changes to say
  why. The note also takes `account.name` rather than hardcoding "Sundaram".

  **Text wears text tokens; the dots carry the colour.** Identity is never colour-alone
  — filled versus hollow, plus a direct label on each — which is also what lets the
  chart skip a hover layer without gating any value behind it.

- **Phase 22 — The last hardcoded id.** `NAV.priya` carried
  `{ path: "/rep/deal/deal-sundaram", label: "Deals needing you" }` — a deep link to one
  fixture, left over from before the routes were parameterised, and the only entity id
  left anywhere in the chrome. A nav item that works only because a particular deal
  exists is a slide pretending to be an application. Deleted.

  That left Priya with one section, so the sub-nav does not render for her at all and
  **Signal itself becomes the destination**, carrying the accent state that would
  otherwise sit on an orphan tab. Written as `sections.length > 1` rather than a persona
  check, so it stays true if either persona's sections change. Rohit is untouched —
  Queue and Team both point at real screens and he needs both.

  `#/rep/deal/deal-sundaram` still resolves; only the nav entry went. Entity ids now
  survive in exactly two places, both legitimate: the guided-tour route list in
  `App.tsx`, which is a scripted walkthrough of one specific story, and `Gallery.tsx` /
  `Comparison.tsx`, which are about that story by definition.

- **Phase 21 — Full access.** The transcript lock was removed and the product aligned to
  what Gong, Chorus and Clari actually do: **managers can open every recording, on every
  row, under every option.** The locked receipt variant, `WITHHELD`, "Transcript not
  shared." and "Priya shared the finding, not the recording." are all deleted;
  `Disclosure.transcriptShared` is gone from the type and every fixture, replaced by
  `openedByManagerAt: string | null`.

  **Why this was right.** A lock a customer's admin can flip is not a product guarantee,
  it is a demo. The old design won a slide and would have lost the first security
  review. What replaces it is weaker and true: **mutual visibility.** The manager opens
  what he likes; the rep sees that he did. Kaveri carries a real
  `openedByManagerAt` so one row demonstrates it in the past tense — a recorded open is
  a fact, a promise about future visibility is only a claim.

  **What it cost, stated plainly.** The disclosure screen's three options previously
  differed on information access, which was the loudest and easiest difference to read.
  They now differ on timing, queue position, forecast treatment and framing. That is
  four axes instead of one, all of them real, but none of them is as immediately
  legible as "he can see it / he cannot" — the screen asks slightly more of the reader
  than it used to. The compensation is that every one of the four is a lever the
  product genuinely operates.

  **The one place the copy nearly broke.** As first specified, Option A said "your
  forecast category stays Commit" and Option B said "stays Commit for fourteen days" —
  which reads as A protecting her *more* than B, exactly inverting the incentive the
  screen exists to create. B is the generous option. Fixed by making the distinction
  default-versus-guarantee explicit: A *stays* Commit, B is *held* at Commit "even if
  the deal moves". If that sentence is ever edited, keep the asymmetry.

- **Phase 0 — Scaffold and tokens.** Vite + React + TS + Tailwind v4 scaffolded.
  `src/styles/tokens.css` holds the brand triad, an 11-step cool-neutral ramp, a
  six-size type scale, a 4px space scale, radius, one shadow, and the accent focus ring.
  `/tokens` renders the specimen sheet, mirrored by `specimen.html`. Contrast ratios are
  measured at render time rather than asserted: grey-600 is the lightest text-safe step
  on canvas at 6.0:1, grey-500 fails at 3.9:1 and is surfaces-only. Verified by headless
  screenshot — greys read neutral, accent appears exactly once, no gradients.
- **Phase 1 — The narrative data layer.** `src/data/` holds the whole Sundaram story as
  typed fixtures, no UI: the Anvaya team (Rohit + 8 reps), Priya's 19 open deals,
  Sundaram in full (4 contacts, 6 calls, 17 transcript segments on 20 Feb with the
  00:31:47 line placed exactly, 8 on 24 Feb, 6 on 12 Jan carrying the board-meeting and
  failed-internal-build lines Phase 4 needs, the email thread, the calendar that stops,
  10 CRM field changes ending 14 Feb), 4 high-confidence Sundaram signals, 2 deliberately
  marginal medium-confidence ones, 3 team signals across the disclosure states, Rohit's
  queue of 4, and Priya's Crystal context. Selectors in `src/data/index.ts`.

  Verified: the 00:31:47 quote is byte-identical across the plan, the primer, the
  transcript segment, and the signal's evidence. No dangling ids across 9 reference
  types, no duplicate ids. Amounts span exactly ₹18,00,000–₹1.4 crore. The money closes —
  ₹96,00,000 closed-won plus ₹1.38 crore in Commit is ₹2.34 crore against a ₹2.25 crore quota
  (104%), ₹1.62 crore without Sundaram (72%), payout delta ₹6,12,000.
- **Phase 2 — Primitives.** `src/components/primitives/`: Receipt (call, email, calendar,
  crm; the call variant expands inline to three segments either side), SignalCard and
  its collapsed form, Button, Field, Divider, Timeline, AvatarStack, Sheet, EmptyState.
  `src/lib/format.ts` holds every date, money, and duration format — all UTC, all Intl,
  no date library. `/tokens` now carries the component gallery, mirrored by
  `gallery.html`.

  Three things the screenshots caught: the collapsed signal card ran its summary inline
  with the headline; overlapping avatars clipped their own two-letter initials, so the
  stack now has a 4px gap instead (the point of initials is that you can read them); and
  **`--text-mono` moved 12px → 13px** because mono renders visibly smaller than sans at
  the same nominal size, which made the amounts and dates in a record row read as
  subordinate to the sans values beside them. Exactly backwards.

  Guardrails audited clean: no hex outside `tokens.css`, no gradient, no blur, no
  semantic red/amber/green, no radius above 6px except the avatar and the timeline
  diamond, and exactly two shadows in the system — the focus ring and the bottom sheet.
- **Phase 3 — Rep capture (mobile).** `src/screens/RepCapture.tsx`, 390 × 844 in a plain
  hairline frame. Header, one line of orientation, three signals ordered by consequence
  (all three are high confidence, so confidence order would say nothing), one pinned
  primary action, and the CRM write below the fold and deliberately quiet. Expansion
  animates `grid-template-rows` 0fr → 1fr — height only, 150ms, no JS measurement, and it
  collapses to nothing when reduced-motion zeroes the duration.

  **It failed its own eight-second test on first render and the fix was copy, not
  layout.** Two of the three headlines were making the same point — "Shalini signs and
  you've never spoken to her" — which cost more reading time than either sentence did
  alone. Rewritten to 47 words from 61, with signal 2 reframed onto the structural fact
  ("Five calls in, and the person who signs has been in the room for none of them"). All
  three signals and the primary action now sit above the fold.
- **Phase 4 — Rep payback (desktop).** `src/screens/RepPayback.tsx`, 1440, two columns
  62/38. Left: the drafted follow-up in full, the three CRM writes as before → after, and
  the three January lines Priya never logged. Right: nine weeks on the Timeline with the
  signals inline as diamonds. New fixtures — `MERIDIAN_DRAFT_EMAIL`,
  `MERIDIAN_PROPOSED_WRITES`, `MERIDIAN_RETRIEVED_FACTS` — so no prose lives in JSX.

  Three fixes the screenshots forced: the inter-column hairline stopped two thirds down
  the page (`align-items: start` → `stretch`); the closing gap lost its dashed rail to the
  `:last-child` rule that hides the rail, which erased the one thing the gap exists to
  show; and **the draft was a card in a column the plan says has no cards** — now flat,
  delimited by its own To/Subject and action rules. A box inside an already-ruled section
  is a card inside a card by another name.

  The CRM writes touch Competitor, Next Step, and Contact Roles. They do **not** touch
  Stage, Forecast Category, Probability, or Close Date — the four fields Priya's
  commission is computed from. That restraint is stated on both screens, and it is what
  separates this from surveillance with good typography.
- **Phase 5 — Disclosure control.** `src/screens/DisclosureControl.tsx`, 1440. Three
  full-width option rows (not cards, not a styled radio list) that expand on selection,
  plus the persistent Crystal panel. Native `<input type="radio">`, visually hidden, so
  arrow-key navigation and screen-reader semantics come free; `:has()` on the wrapper
  drives the open state. The `<label>` wraps only the head — label takes phrasing
  content, so a consequence panel inside it would be invalid.

  **Two things carry the argument.** Option A renders *Rohit's actual row*, including
  the withheld receipt — the receipt's own shape with a dashed rule and "Transcript not
  shared." A promise about what someone else can see is worth nothing unless it is
  checkable, so she is shown his screen rather than told about it. And the Crystal panel
  states plainly that `₹19,08,000` is identical under all three options, then goes further:
  *"If Sundaram slips you land at 72% and ₹12,96,000… Saying so today costs nothing, and it
  is the only thing on this screen that gives you a fortnight to stop it."* The deal
  dying costs her money. Flagging it does not. Both are true and both are on the page.

  **Accent budget is exactly two: the attainment bar fill and the Confirm button.**
  Selection is therefore carried by ink — the chosen option's title goes to
  `--ink-display` and its consequences open, which is louder than a coloured border.
  The dismissal radios were leaking a third accent via `accent-color`; now ink.

  Fixes the screenshots forced: `<p>` default margins were inflating the consequence
  list into something that read as unrelated paragraphs, and the accelerator label sat in
  the middle of the scale row like a legend for the whole bar — now anchored under its
  own tick, reading leftward so it cannot collide with the 120% end.

  There is deliberately **no fourth option.** "Keep this to myself" is the one a user
  would ask for and the one that makes the product a lie.
- **Phase 6 — Manager queue.** `src/screens/ManagerQueue.tsx`. Four hairline-separated
  rows, a text-only forecast line, and nothing else. No KPI tiles, no chart, no sortable
  table, no health scores, no colour-coded rows.

  **The accent colour does not appear on this screen at all.** Four rows with four blue
  buttons would be the product ranking Rohit's morning past the point where it knows
  anything — it orders the queue and then stops. All actions are secondary or ghost.

  **The lock is visible without being clicked.** Three of four rows render the withheld
  receipt — the receipt's own shape, dashed rule, greyed — and the fourth renders a full
  expandable transcript because Meera escalated. The contrast between rows 1 and 2 is the
  ethics argument made into a pixel, and it only works because both states are on screen
  at once.

  Data rebalanced to make that possible: Kaveri's signal moved from an email header to a
  **call** (new `call-kes-01` + 5 segments, contacts Rahul Bakshi and Ishita Sen) so
  the escalated row has a transcript to open; Narmada moved to `rep_handling`. Three
  disclosure states across four rows, all six signal types now in use.

  The screenshots caught one real error: the withheld state said **"Transcript not
  shared"** over a CRM field history and an email thread — the product describing
  evidence it does not have. Now source-aware: transcript / thread / calendar detail /
  field history, with the explanatory line matching ("shared the finding, not the field
  history").

  One line settles the sharpest objection a reviewer could raise. Rohit sees the
  *finding* in full — enough to act — and not the recording, which is the raw material
  for second-guessing how the rep ran her call. `Priya shared the finding, not the
  recording.` The signal travels; the transcript does not. That is the whole thesis, on
  the manager's screen, in seven words.
- **Phase 7 — Signal correction.** `src/screens/SignalCorrection.tsx`. The Arka false
  positive, rendered in the same `SignalCard` at the same weight as Sundaram's — the
  product does not know it is wrong, and styling a medium-confidence signal differently
  would be it pretending to a certainty it does not have.

  **The consequences preview before she commits, not after.** Same trust mechanism as
  Option A showing Rohit's screen: reason capture → what changes → Confirm. A correction
  path that only reports where it went *after* you have spent the thirty seconds is a
  path nobody uses twice.

  Four rules, each with its scope on its face: the rule that changes (a competitor named
  by a technical evaluator, **on this account only**), the threshold that moves (medium →
  high, via the `Field` before → after), the silence rule stated plainly — *"Below this
  confidence, we say nothing rather than guess"* — and **what does not change**. That
  fourth block answers the question a reviewer asks next, before they ask it: dismissing
  is not a mute button. `Not a rule about engineers, and not a rule about your book.`

  The trust ledger is three lines with tabular numerals and a rule above the total. It
  balances (24 shown = 21 useful + 3 dismissed) and it looks like a ledger because it is
  one — a number the rep can check, not a score the product awards itself. **Phase 8 must
  lift it into the app shell**; a precision figure that only appears on the screen about
  being wrong is a precision figure nobody sees.

  Audited clean: no thumbs, no stars, no "Was this helpful?", no apologetic microcopy, no
  emoji, no charts. One primary action per screen across the whole prototype — zero on
  the manager queue.
- **Phase 8 — Shell, flow, before/after.** `src/components/AppShell.tsx` and
  `src/screens/Comparison.tsx`. Six-step flow wired end to end, nothing dead-ends.

  **The active nav state is a surface lift and ink, NOT the accent — a deliberate
  departure from the build plan.** The shell wraps every screen, so an accent there would
  spend one of the two permitted appearances on *every* screen permanently, forcing the
  disclosure screen to choose between its attainment bar and its Confirm button, and the
  comparison screen to mark only one of its two spans. Persistent chrome is the most
  expensive possible place to spend a rationed colour. Final tally, all within budget:
  shell 0 · capture 1 · disclose 2 · payback 1 · queue 0 · correct 1 · compare 2.

  **The persona switch moves to the next screen in the flow belonging to that persona,
  wrapping.** From the payback, switching to Rohit lands on his queue; from the queue,
  switching back to Priya lands on the correction. That is exactly the demo path with no
  navigation — one control, and the walkthrough drives itself.

  Keyboard: `←` `→` step through the flow, `P` toggles presentation mode. The handler
  ignores keys typed into an input or textarea, so arrowing through the dismissal note
  does not jump the screen.

  **The comparison is the deck slide.** Two rails, 8 Jan – 31 Mar, same scale, positions
  computed from real dates rather than eyeballed. Ticks for every event, hairline diamonds
  for the moments that matter, and the two spans in accent: **26 days against 7**.

  The bottom rail ends "Contested", not "Closed Won". That is not modesty — it is the
  only claim the design can support, because nothing in this product touches Shalini's
  decision. What it changes is *when the conversation happens*, and the line under the
  rail says so.

  **The span is 7 days, not the plan's 6.** Option A's window is seven days in five other
  places (`escalatesOn`, "You have seven days", "Resolves 27 Feb"); changing it to six to
  match one line of the brief would contradict all of them. The argument is 26 against a
  single digit — 7 versus 6 is immaterial, and 7 is internally consistent.

  Screenshots caught two layout bugs: the month scale started 24px left of the rails
  (`margin-left` missing the grid gap), and row-0 labels wrapping to two lines landed on
  top of row 1. Rows now sit 58px apart with labels capped at 104px, which is narrow
  enough that the closest pair on either rail — 20 Feb and 3 Mar — cannot touch.

  Final audit: exactly **one elevation shadow** in the system (the bottom sheet); the
  other `box-shadow` uses are the focus ring. No gradients, no blur, no hex outside
  `tokens.css`, no radius outside the three tokens.
- **Phase 9 — Audit and polish.** No new features. Seventeen automated checks over every
  `.ts`, `.tsx`, and `.css` file, with comments stripped so prose describing a ban did
  not read as a violation.

  **Slop audit passed clean on eleven of eleven** — no gradients, no blur, no hex outside
  `tokens.css`, no semantic red/amber/green, no radius outside the three tokens, no
  keyframes or glow, no badge misuse, no banned copy, no placeholder text, no emoji. The
  only pattern hit was Ravi saying "the job reports success" in dialogue.

  **Six real defects, all fixed:**

  1. **Contrast — `ink-disabled` measures 2.4:1 and was carrying meaning.** Worst case:
     *"Transcript not shared."* — the most consequential sentence on the manager's screen
     was the least legible thing on it. Moved to `ink-secondary` (6.0:1), along with the
     empty-field value, the CRM disclosure hint, both axis label sets, the placeholder,
     and the absent-avatar initials. `ink-disabled` now appears only on `:disabled`
     controls and pure decoration, which WCAG exempts.
  2. **`--receipt-rule` failed non-text contrast.** It draws the timeline diamonds and
     rail markers — graphical objects that carry meaning, so WCAG 1.4.11 wants 3:1 and
     grey-400 gave 2.4:1. Now grey-500 at 3.9:1, and the better "mid grey" anyway.
     Re-screenshotted: still a hairline, still not a callout.
  3. **Prose and names in monospace.** `.shell__step` set a whole sentence in mono;
     `.queue__owner` and `.preview__meta` set rep names in it. Split so only the figure
     is mono. **Mono now touches no words anywhere in the system**, verified by check.
  4. **Two hardcoded strings in JSX** — the comparison title and Option B's "Get Rohit
     in front of Shalini". Both now resolve through selectors.
  5. **Missing empty states** on the two lists that can genuinely be empty: the manager
     queue and the capture screen. Both written as good news, because that is what they
     are — most calls contain nothing worth interrupting anyone for.
  6. **Touch targets** under 44px on `.receipt__expand` and `.capture__crm-toggle`, both
     of which appear on the mobile screen. Fixed under `(pointer: coarse)`.

  **One knowing deviation, documented in `tokens.css`:** mono extends to quantities —
  money, percentages, ledger counts — where the brief says dollars only. The Crystal
  panel puts `104%` directly above `₹19,08,000`; splitting those across two families to
  honour the letter would look like a mistake. The bound that matters, mono never
  touching words, is intact and enforced.

  Responsive verified at 1280 and 1440; the mobile screen is fixed at 390 by design.
- **Post-Phase-9 — the build actually runs.** Node 24.18.0 LTS installed; `npm install`
  clean (83 packages, 0 vulnerabilities).

  **Nine phases of TypeScript produced exactly two errors**, both the same trivial thing:
  `PROTOTYPE_NOW` and `TEAM_FORECAST` were imported into `src/data/index.ts` purely to be
  re-exported, while a separate `export … from "./manager"` already did that. Removed.
  `tsc -b` and `vite build` both pass — 59 modules, 281 kB JS (84 kB gzipped), 40 kB CSS.

  Every route screenshotted against the running dev server. The React output matches the
  static mirrors, which retroactively validates the whole no-Node workflow: the mirrors
  were telling the truth for nine phases. The `/tokens` route computes contrast at render
  time via `getComputedStyle` and produces the same ratios as the offline check — 6.0,
  8.6, 12.0, 15.7, 17.7, with grey-500 correctly dimmed at 3.9.

  The persona-switch algorithm was verified separately against the five transitions that
  matter; it produces the plan's demo path exactly, including the wrap.

- **Phase 10 — Make it a prototype, not a slideshow.** Fair criticism after the first
  live run: six screens each rendering fixtures, with a "flow" that only changed which
  one you were looking at. Nothing you did on one screen affected another, so the central
  claim — *the rep controls how it travels, not whether* — was **asserted, never
  demonstrated**.

  `src/state/AppState.tsx` is now the live store: clock, disclosures by signal, dismissals,
  email status, CRM edits and acceptances, derived ledger. In memory; reload restarts the
  story.

  **The branch that matters.** Priya's choice on the disclosure screen is what Rohit sees
  on his Monday, verified end to end over CDP:

  | Her choice | His row |
  |---|---|
  | *I've got this* | "4 days remaining, then it moves to the top of your queue" · full receipt, expandable · "Worth doing" — SUPERSEDED IN PHASE 21 |
  | *Get Rohit in front of Shalini* | "Priya asked you in on 20 Feb." · full verbatim, expandable · "Priya has asked you to" — SUPERSEDED IN PHASE 21 |
  | *This isn't a risk* | the dismissal and her reason, full receipt — SUPERSEDED IN PHASE 21 |

  **The clock is the proof.** `applyTime()` turns a `rep_handling` disclosure whose
  deadline has passed into an escalation — transcript opens, his line changes, and she did
  nothing. That is "it travels either way" implemented rather than promised. Advance +7
  days on Option A and watch the row change.

  Also live: sending the draft sticks, CRM writes edit inline and can be kept, dismissing
  removes the signal from Priya's list and moves the ledger in the sidebar, and every
  screen has a visible way forward rather than relying on arrow keys.

  One bug the driven test caught: after a *time-triggered* escalation the intervention was
  still labelled "She has asked you to" — but she asked for nothing, the clock ran out.
  The product should not put words in her mouth.

  **The static mirrors (`gallery.html`, `screens.html`, `specimen.html`) are now legacy.**
  They were the only way to see anything before Node was installed and they served nine
  phases honestly, but the running app is the source of truth from here. Do not spend
  effort keeping them in sync.
- **Standalone build.** `npm run build:standalone` → **`everstage-signal.html`**, one
  322 kB file with the CSS and JS folded in. Opens from `file://` with no server, no
  Node, and no network — the whole prototype, including the branching and the clock,
  survives being emailed or dropped on a USB stick.

  `scripts/build-standalone.mjs` does it in ~40 lines rather than adding a dependency.
  Two hazards, both handled and both worth knowing:

  1. **`String.replace` with a string replacement interprets `$&`, `` $` ``, `$'`, and
     `₹100`.** Minified JavaScript is full of `$` sequences, so a string replacement
     silently splices the matched `<script src=…>` tag back into the middle of the
     bundle. Use replacer *functions*. This bit on the first build and the
     `assets/`-survived guard is what caught it — keep that guard.
  2. A literal `</script` anywhere in the bundle would close the tag early, so it is
     escaped.

  `base: "./"` and `inlineDynamicImports` are set in `vite.config.ts` so there is exactly
  one CSS and one JS chunk to fold in.

  Verified by loading the file from an isolated directory over `file://` and driving it:
  React mounts, both disclosure branches produce different manager views, and +7 days
  still auto-escalates.

  Step labels no longer carry dates — the simulated clock owns the date now, and a static
  "Mon 23 Feb" in the same bar as a clock reading 2 Mar reads as a bug.

- **Phase 10 — Parameterise everything.** Pure refactor, no visual change. Screens took
  hardcoded string literals (`getDealById("deal-sundaram")`) and RepCapture held a
  hardcoded array of three signal ids; there were 30 such literals. Now every screen
  takes an id: `RepCapture({callId})`, `DisclosureControl({signalId})`,
  `DealView({dealId})` (was RepPayback), `SignalCorrection({signalId})`.

  Hash router parses segments — `#/rep/call/:callId`, `#/rep/signal/:signalId/decide`,
  `#/rep/deal/:dealId`, `#/rep/signal/:signalId/correct`, `#/manager/queue`, `#/compare`.
  `/rep/pipeline` and `/manager/team` route to honest stubs until Phase 11.

  **Two derivations replaced hardcoding rather than moving it.**
  `getSignalsForCall` links signals to calls by *timestamp window* — a signal belongs to
  a call if it fired on that deal between the call's start and a minute after it ended.
  That is how Sundaram's three attach to `call-mer-05` even though only one quotes the
  transcript. And `getCommissionImpact` is now computed from the rep's closed-won plus
  their Commit total, for any deal — Priya + Sundaram still yields 104% / 72% / ₹6,12,000
  exactly, and a Best Case deal correctly moves nothing, which the panel can now say.

  Verified: all six tour steps render identical element counts to before.
  `#/rep/call/call-hal-01` renders Arka's marginal signal; `call-mer-01` renders the
  empty state; `#/rep/signal/sig-kestrel-champion/decide` shows Meera's own 118%;
  `#/rep/deal/deal-sable` renders three empty states rather than blank sections.

  One hardcoded id remains, in `Comparison.tsx` — Sundaram-specific by nature, as the
  plan allows.

- **Phase 11 — The two missing surfaces.** `RepPipeline` (`#/rep/pipeline`) and
  `ManagerTeam` (`#/manager/team`). Both dense lists, neither a dashboard.

  **Pipeline: 19 deals in two groups — 3 need her, 16 do not.** The proportion is the
  argument. A product willing to say most of a book is fine earns the right to be
  believed about the one deal that isn't, and that is the only currency this product has.
  The three are Sundaram, Arka, and Annapurna, derived — a deal qualifies if it carries
  a live signal with no disclosure decision yet, so Sundaram still qualifies on its
  buyer-absent and calendar signals even though the competitor one is already triaged.

  **`nextMeetingAt` is new on `Deal`, and the column is the design decision.** Null is
  not missing data, it is the finding — no CRM asks a rep to record it, and it is the
  strongest single predictor of a dead deal. It renders as "none booked" in secondary
  grey with no icon and no colour, which works precisely because 10 of 19 rows say it
  and it is unremarkable on most of them. Sundaram in Negotiation with nothing booked
  sits three rows from Suryodaya in Negotiation with 25 Feb.

  **Team: not a leaderboard, and the sort proves it.** Reps are ordered by whether they
  need Rohit, then alphabetically. Aditya at 131% is last; Vikram at 67% is seventh.
  Attainment is present as context — monospace, secondary, unranked, uncoloured — because
  sorting eight people by a percentage is a different product with a different effect on
  how they behave. Everstage already sells that screen; it lives in Incentives.
  Each row names the deal and gives the reason, because "3 items" is not actionable
  before nine o'clock.

  Verified: 19 and 8 rows, zero `<svg>`, zero filters or selects on either screen.

- **Phase 12 — Make the shell real.**

  **The clock control is gone**, along with the `advance` and `reset` actions. `NOW` is a
  constant in `src/data/manager.ts` and every countdown computes from it against dates
  already sitting in the disclosure data.

  Deleting it removed the only way to *watch* an escalation, so I moved one: Ananya took
  Narmada on twelve days ago and her seven days expired on the 19th. At `NOW` the queue
  therefore shows **four genuinely different disclosure states side by side** — Sundaram
  "4 days remaining", Kaveri escalated by choice, Narmada escalated by the clock,
  Lohit dismissed. That is the mechanism demonstrated across four deals rather than
  manufactured by a button, which is the plan's argument and it is right.

  **Persona is derived from the URL rather than stored.** The plan asked for persona in
  context; deriving it from the route is strictly better because the two cannot diverge.
  Pasting a `#/rep/…` URL while viewing as Rohit flips the persona and swaps the sidebar,
  verified.

  Sidebar: Incentives, CPQ, and Planning are `aria-disabled` with
  `title="Not part of this prototype"`, because faking destinations is worse than
  admitting where the prototype stops. Under Signal, Pipeline · Deals needing you for
  Priya, Queue · Team for Rohit.

  **The guided tour is now an overlay, entered from a text link in the sidebar footer.**
  When it is off there is no step counter anywhere and the arrow keys do nothing. Escape
  or stepping off the path exits and leaves you where you are.

  One bug worth recording: the "stepped off the path" guard fired during the tour's *own*
  opening navigation, closing it instantly, because `touring` is set before the hash
  finishes changing. Fixed with a ref that only permits exit once we have actually been
  on the path.

  **No dead ends.** "Not now" defers a queue row for the session; the other two open a
  composed-message panel using the same pattern as the drafted email, with
  "Nothing sends from this prototype." stated on it.

- **Phase 13 — Make the rest of the world real.**

  **The suppressed list is the best thing in the prototype now.** `#/rep/pipeline` ends
  with "Held back this week — 2": two silences the product detected and chose not to show,
  withheld for *different* reasons, which is what makes it read as judgement rather than a
  special case. Annapurna is somebody else's out-of-office. Vasant is our own unanswered
  obligation — silence is not a signal when you are the one who has not replied. Each
  reason sits against the receipt's own left rule, because that is what it is: evidence
  for a decision, just a decision to stay quiet. Then, plainly:
  *"Below this confidence, we say nothing rather than guess."*

  Given full width under her pipeline, not an accordion. Tucked away it reads as a
  disclaimer; in the open it reads as the product showing its work.

  **One reconciliation the plan needed.** It asked for Annapurna to be suppressed *and* for
  "Needs you" to stay at three. Suppressing Annapurna removes it from that group, so I added
  a genuine third: `sig-kirkwall-no-meeting` — Konkan closes in eleven days, in
  Negotiation, with nothing in the diary since the redlines went out on 6 Feb. It is the
  most alarming row in the table and it was sitting there unflagged. Needs you is now
  Sundaram, Arka, Konkan.

  **Five signal-bearing deals render end to end.** Added only the evidence their own
  signals cite — Narmada's field history (close date unmoved since 6 Jan while the stage
  moved twice) and Lohit's thread (Nikhil warning Sanjay about the Plant 2 migration, which
  is exactly what Sanjay's dismissal says). Nothing invented. Non-Sundaram deals show three
  empty states each rather than blank sections.

  **Arka's correction is now obviously correct rather than asserted.** Its deal view
  ends with the pricing walkthrough booked for 26 Feb, so a reviewer arriving from the
  pipeline can see it is a healthy deal before reading why the competitor mention was
  dismissed. Same Timeline component, opposite conclusion: Sundaram's rail ends in a hole.

  **`sig-mer-silent` deliberately still does not render on the deal view**, contrary to
  the plan's item 4. It is dated 17 March; the deal view is set on 23 February. Surfacing
  it would be the product showing a future it cannot know. It *is* rendered — on the
  Comparison screen's top rail, which is where a future that already happened belongs.

  Data hygiene: the "Audit log schema to follow separately." line is out of the drafted
  email, and the fixture greps clean for TODO, placeholder, and lorem.

- **Phase 14 — Audit and demo prep.** No new features.

  **Slop audit clean on all ten checks.** Two flags were false positives worth recording
  so nobody re-investigates them: `filter` in RepPipeline is `Array.prototype.filter`, and
  `trophy`/`leaderboard`/`unranked` in ManagerTeam appear only in the doc comment
  explaining the screen is deliberately none of those things.

  New-screen checks pass. RepPipeline: no chart, no filter bar, no coloured cells, no
  badge on the signal line, probability never rendered. ManagerTeam: not sorted by
  attainment, attainment uncoloured, no chart.

  **The Receipt has one definition and no screen-scoped overrides** — it renders
  identically on the deal view, queue, disclosure, and correction screens. (The pipeline
  carries no Receipt: it is a list, and the signal line there is a truncated sentence.)

  Two real findings, both fixed:
  1. **RepPipeline had no empty state for "Needs you"** — reachable by triaging all three
     signals, and the single most important empty state in the product. It now says
     "Nothing needs you." and sounds like the good news it is.
  2. `.tour__step` was the last unclassified monospace rule. Kept, with the functional
     reason written down: tabular figures hold "4 / 6" the same width as "1 / 6" so the
     label beside it does not shift as you step.

  **Nine deck deep-links verified from genuine cold page loads** — `Page.navigate`, not
  hash changes, because that is how a deep link is actually used. All nine mount and
  render their heading with zero runtime errors.

### Deck deep links

```
#/rep/pipeline                           19 deals · ₹11.2 crore open
#/rep/call/call-mer-05                   Sundaram capture, mobile
#/rep/signal/sig-mer-competitor/decide   the disclosure decision
#/rep/deal/deal-sundaram                 Sundaram deal view
#/rep/deal/deal-arka                  Arka — healthy, meeting booked
#/rep/signal/sig-hal-competitor/correct  the correction
#/manager/queue                          4 deals need you this week
#/manager/team                           8 reps
#/compare                                the same nine weeks, twice
```

**The guided tour is a presentation layer over a browsable app, not the app itself.** It
is opt-in from the sidebar, it renders as a bar pinned to the bottom, and when it is off
there is no step counter anywhere and the arrow keys do nothing. Every screen above is
reachable and complete without ever starting it — which is the point of Phases 10 to 13.

- **Phase 15 — Visual system rebuild.** No new screens, no data changes, no IA changes.
  The diagnosis was right and worth recording: the build read as *a wireframe with nice
  typography*. Everything sat in the grey-500..700 band, there was no true ink anywhere,
  and the accent appeared **once across the entire application**. I had documented that
  two-per-screen budget as a virtue and spent effort defending it. It was absence, not
  restraint.

  **Two rules now govern colour, and they are the system.** Colour marks where you can
  *act*, never how bad something is — so the decision carries the accent, not the deal.
  And time gets its own ochre, used only for elapsed and remaining time. Both derived
  from what the product is, which is why there are exactly two and why neither can drift
  into a traffic light.

  **Contrast, measured after rebuild** (all clear 4.5:1 on page, raised, and sunken):
  ink-primary 17.2 / 18.1 / 16.2 · ink-secondary 7.5 / 7.9 / 7.1 ·
  ink-tertiary 4.9 / 5.2 / 4.7 · time 4.9 / 5.2 / 4.6 · accent 5.4 / 5.6 / 5.0.
  Two brief values needed darkening to get there: `--ink-tertiary` from #6b7280 (4.3 on
  the receipt surface) and `--time` from #b4762a (4.0). Both are now the darkest value
  that keeps the hue and clears the threshold.

  **The Receipt is a different material.** Its own sunken surface — which nothing else in
  the system uses — a 2px rule, an ochre mono source line, and the verbatim at *full ink*.
  It used to render in grey, which was the worst single decision in the old build: the
  most trustworthy content in the product was styled as the least important.

  **Expansion motion**: the cited line is anchored — no movement, no reflow, no contrast
  change — while surrounding segments fade in staggered *outward from the quote*. Context
  grows around the evidence; the evidence does not move.

  **The commission bar receives an impulse and holds.** 140ms scale-y pulse, threshold
  ring fading over 400ms, then the sentence resolves in at 200ms. Animating a quantity
  that visibly declines to change is the thesis as motion.

  **Accent / time instances per screen** (live computed styles, not source counts):
  RepPipeline 3/10 · DealView 4/7 · DisclosureControl 3/4 · ManagerQueue 5/5 ·
  ManagerTeam 12/0 · Comparison 0/8 · RepCapture 2/3.

  **Density**: page headline 48px → 24px, body 15 → 14, table rows 44px,
  **13 of 19 pipeline rows visible at 1440×900**, up from 3.

- **Phase 16 — Direction lock: "Record".** RepPipeline only; the brief says prove it on
  one screen and stop.

  The product's atomic unit is a piece of testimony with a timestamp, so the visual
  language comes from records and archives. Three planes — dark chrome, warm paper, a
  sunken surface reserved exclusively for evidence. Three type voices — Instrument Serif
  for titles and hero numbers, Inter for UI, JetBrains Mono for anything time-stamped.
  `<RecordMark>` is the motif: a 2px rule with a mono timestamp at its head, destined for
  the receipt, timelines, countdowns, the silence gap, and the comparison rails.

  **Fonts are self-hosted, not linked.** Google Fonts is a network dependency and the
  standalone HTML has to work from `file://` with nothing. Latin subsets only, 93 kB for
  all three.

  Two bugs worth recording:
  1. **`record.css` was imported before `screens.css`**, so the superseded rules won. The
     sidebar stayed light and "Decide" rendered accent-on-accent — an invisible label in a
     blue box. Record is the current direction and must be imported last.
  2. **The standalone build silently dropped the fonts.** Vite emits `url(./inter-*.woff2)`
     as a bare relative filename, and the old guard only looked for `assets/`. The file
     looked right where it was built and fell back to Georgia anywhere else. The inliner
     now folds fonts in as base64 data URIs, and the guard rejects *any* surviving
     non-data `url()`. Standalone is 478 kB and verified from an isolated directory.

  Contrast after the palette change, all clearing 4.5:1: ink 17.1 / 18.1 / 15.5 ·
  ink-secondary 7.7 / 8.1 / 7.0 · ink-muted 5.1 / 5.4 / 4.7 · time 5.2 / 5.5 / 4.7 ·
  accent 5.6 / 6.0 / 5.1 · chrome-text on chrome 14.3 · chrome-muted on chrome 6.4.
  `--ink-muted` needed darkening from the brief's #7C818A, which measured 4.0:1 on the
  evidence surface.

- **Phase 17 — Composition across the remaining screens.** No new components; the brief
  for this phase is that no screen may finish as a single uninterrupted left-aligned
  column.

  Every screen now has a header band, at least one raised panel, and something
  substantially larger than body text — verified programmatically against the live DOM,
  not by eye. Two exceptions, both correct: RepCapture is a 390px phone where a 26px
  element would be wrong, and Comparison needed a panel added around its two rails so
  they read as one comparison rather than two stacked timelines.

  The composition decisions that carry the most weight:
  - **DealView has two anchors** — the deal name in display serif on the left, `₹72,00,000`
    in hero mono on the right — and a real 1px spine between its columns rather than
    whitespace.
  - **The silence gap is now physical.** An ochre-wash block with a dashed record mark
    down its side and real vertical height, instead of a dashed line with a caption. It
    is the most important thing on that timeline and now looks like it.
  - **DisclosureControl's two numbers carry the argument at hero scale** — 104% in the
    display serif, ₹19,08,000 in hero mono. They used to be body-sized.
  - **Comparison is a slide.** 26 days and 7 days in ochre serif at 52px are the two
    biggest things on the page, which is exactly what that screen is for.
  - Queue items became panels; the recommended action is the only filled button on a row.

- **Phase 18 — Motion.** Six moments, verified by driving the real browser rather than by
  watching.

  1. **Page entry** — band leads, content follows 60ms behind, 220ms ease-out. Keyed on
     the route so it replays on navigation, which also serves as the persona cross-fade.
  2. **List stagger** — 24ms per row, capped at twelve. Past that the stagger stops being
     legible and starts being a wait. Each group staggers independently.
  3. **Receipt expansion** — measured: the cited line has **0 running animations** while
     four surrounding segments animate. The quote is anchored; the context grows around
     it.
  4. **The commission bar** — measured mid-animation at `scaleY(1.435)` while its width
     and the figure are byte-identical before and after. It pulses and refuses.
  5. **Option selection** — the wash fills from the left rule outward (`transform-origin`
     left), consequences stagger in behind it at 20ms.
  6. **Interaction layer** — 90ms hover, 0.98 press, and one focus treatment on every
     interactive element.

  With `prefers-reduced-motion: reduce` emulated, `document.getAnimations()` returns **0**.

  **One deliberate deviation.** The brief specifies the bar impulse as scaleY 1 → 1.06 → 1.
  On a 6px-tall bar that is a third of a pixel and invisible, so it uses 1.45 over the
  same 140ms. The intent is preserved and the number is not — a gesture nobody can see is
  not restraint, it is an animation that failed.

- **Phase 19 — Detail pass.** Contrast measured across twelve pairings including
  `time on time-wash` (4.5, flattening the alpha onto its base before measuring) and both
  chrome pairings — **all pass**. Slop audit clean; four flags were false positives worth
  recording so nobody re-investigates: "glow" appears only in comments saying *not* a
  glow, "pulse" is inside the variable `impulse`, "Fair warning" is Nikhil's dialogue, and
  `filter` is `Array.prototype.filter`.

  Three real fixes:
  1. **Off-grid values** — 7px markers to 8px, a 58px label row to 56px.
  2. **The display serif was overused.** Eight serif elements on DisclosureControl. The
     band lede went back to UI secondary, which is what the original brief specified. The
     serif earns titles and hero numbers; it does not earn every line that matters.
  3. **The sidebar's dead middle**, flagged since Phase 17. The ledger was pinned with
     `margin-top: auto`, leaving a gap mid-nav. It now follows the navigation and only the
     tour link is pinned. Empty space at the foot of a sidebar is normal; empty space in
     the middle reads as unfinished.

  Edge cases: long company names truncate with a `title` attribute, and the pipeline
  regrids below 1360px so dates and stages give up width before company names do.
- **Phase 20 — Ship.** Ten deep links verified from genuine cold page loads
  (`Page.navigate`, not hash changes) with zero runtime errors, and screenshotted at
  1440×900 into `/screenshots`. Presenting mode measured: pressing **P** removes the
  sidebar, top bar, and persona switch, leaving only the content region.

- **Phase 19 (out of sequence — the design-system revamp) — LEDGER.** `record.css` was
  deleted and replaced by `ledger.css`; `tokens.css` was re-derived from scratch. What
  was actually wrong with Record, stated plainly, because each fix follows from it:

  1. **The 232px sidebar was the loudest element on every screen and carried the least
     information.** Three inert nav items, two links, three counts, then ~700px of void.
     It is still a sidebar, and now it holds the whole of the chrome — products,
     sections, ledger, tour link, persona switch — with the foot pinned by
     `margin-top: auto`. There is no top bar. **The sidebar was never the problem; the
     void in it was.**

     Two intermediate passes were tried and reverted, and both are worth knowing about
     because the reasoning is the useful part:

     - A **52px vertical spine** with the products as rotated mono labels and an accent
       fill running the page height. The most distinctive thing in the build and the
       wrong call — chrome is the one element on every screen and should be the least
       surprising part of the product.
     - **Two horizontal bars**, a chrome topbar and a paper sub-bar. Conventional and
       fine, but it put the account controls and the section nav in two different
       places and left the sidebar's vertical room unused.

     The landing point takes the lesson from both: conventional shape, everything in one
     place, and no element of chrome that carries less information than the space it
     occupies.
  2. **Content was stranded.** The pipeline sat in a 1080px column on a 1440px canvas;
     every manager-queue card was half empty. `--measure` went to 1560, the pipeline
     became a full-bleed ruled table, the queue split into evidence-left /
     decision-right, the team screen moved "this week" beside the rep name instead of
     under it, and the correction screen split into what-you-tell-it / what-it-does.
  3. **The ochre chips were a traffic light in one hue.** `none booked` and `4 days
     remaining` rendered as filled highlighter blocks — the exact thing the constraints
     ban, wearing a colour that was supposed to be exempt because it measured time.
     `--time` now gets ink and a 1px rule and no fill, anywhere.
  4. **The serif had no hierarchy left.** It styled the masthead *and* every card title,
     so "19 deals" and "This isn't a risk" were the same voice. `--text-title` is Inter
     600 now; the serif appears once per screen plus the two comparison verdicts, and
     `--text-hero` went 52 → 64px because it no longer has to share.
  5. **Everything was a white card on beige.** Cards were removed from the system
     outright. `--surface-raised` aliases onto `--paper` so that ~2,700 lines of older
     CSS asking for a floating panel silently get the sheet, and `ledger.css` strips the
     borders and radii off the ones that mattered.

  **The rail** is the new invariant: a fixed `--rail-width` timestamp column with a
  `--rule-column` down its edge, in the same place on the pipeline, the queue, the
  held-back list, the deal timeline and the comparison. It is the RecordMark promoted
  from decoration to layout.

  **The one detail the whole system rests on:** `gap: 0` on any table grid, with the
  padding moved inside the cell. A grid gap puts space between cells, and space between
  cells makes a continuous vertical column rule impossible. Vertical rules are what a
  card cannot do; they are the difference between a ledger and a list.

  Verified by screenshotting all nine routes in headless Chrome at 1440×1050 and fixing
  what the captures showed: an underline that ran
  the full width of a flex cell rather than under the two words that earned it (wrapped
  in an inner span); a `width: 100%` flex item that shrank back onto the masthead's
  baseline instead of wrapping under it (`flex: 0 0 100%`); two stacked accent washes
  turning the selected disclosure option lavender; and per-child borders on the queue row
  drawing a column of disconnected ticks instead of one rail.

  Also rewritten: `/tokens`, which had been documenting the Phase 14 grey ramp — it now
  reads every value back out of the live custom property at render time, which is the
  only way a specimen sheet stays true.

### Deck deep links

```
#/rep/pipeline                            19 deals · ₹11.2 crore open
#/rep/call/call-mer-05                    Sundaram capture, mobile
#/rep/signal/sig-mer-competitor/decide    the disclosure decision
#/rep/signal/sig-hal-competitor/decide    the same screen, a different signal
#/rep/deal/deal-sundaram                  Sundaram deal view
#/rep/deal/deal-arka                   Arka — healthy, meeting booked
#/manager/queue                           4 deals need you
#/manager/team                            8 reps
#/rep/signal/sig-hal-competitor/correct   the correction
#/compare                                 26 days against 5
```

**The guided tour is a presentation layer over a browsable app, not the app itself.**
Phase 38 made it the first thing a reviewer meets — an opening card on a bare load, which
does NOT appear when the URL carries any of the deep links above. It is still declinable,
still exitable at any step, and when it is off there is no step counter anywhere and the
arrow keys do nothing. Every link above is reachable and complete without starting it.

---

## Summary

**Everstage Signal** is a clickable prototype of a fourth Everstage product: an AI layer
that reads the calls, email, and calendar a sales team already generates, and surfaces
what matters *to the rep first*. Six screens follow one deal — Sundaram Logistics,
₹72,00,000 lost over nine weeks because a competitor was named for four seconds at 00:31:47
on a Friday and nobody heard it. Priya sees the signal the afternoon it exists, with the
receipt attached; she chooses how it travels but not whether, and the screen that lets her
choose shows her both the manager's actual view and the fact that her commission does not
move either way. Rohit gets four decisions on Monday morning instead of 150 rows, with full
access to every recording and the rep able to see when he opens one. One screen shows the product
being wrong and exactly where the correction lands. The last screen puts the two
timelines side by side: twenty-six days from signal to discovery, against five — and it
ends "Contested", not "Closed Won", because nothing here touches the buyer's decision.
Every name, date, and figure resolves from `src/data`. The system is **Cockpit**
(Phase 30): a cool grey ground that is never content, white panels with hairline edges
and a three-layer resting shadow that always are, a teal accent that appears only where
you can act, an amber reserved for elapsed and remaining time, and three voices —
Schibsted Grotesk, Inter, IBM Plex Mono. It is the design system of the FinOps
bill-verification cockpit, carrying this product's argument. What it refuses is what it
always refused: no health score, no colour-coded rows, no red/amber/green on any deal.

- **Phase 42 · CONSEQUENCE MOTION.** The build had arrival motion and almost no
  consequence motion, and that is the whole diagnosis of "a bit static".
  Measured by driving the real interactions and counting
  `document.getAnimations()`: page entry, the row stagger and the receipt
  expansion all run — and then **sending the drafted follow-up, the most
  consequential control on the deal screen, produced ZERO running animations.**
  Keeping a CRM write, deferring a queue row and opening any of the three top
  bar menus produced none either. The prototype animated when you ARRIVED
  somewhere and sat still when you DID something, which is the wrong way round:
  nothing the product did acknowledged that you had done it.

  Six moments, all of them state changes, because the rule this system already
  had is that motion explains a state change or does not exist.

  - **The menus and the two search fields** appeared complete between frames,
    which reads as a repaint. 6px and a 0.98 scale from the corner they were
    opened from; the results list under the global search does not scale,
    because a scaling list under a caret reads as the field moving.
  - **The draft is sent.** Three buttons become one sentence, and it now
    resolves in the same shape the Crystal panel uses when its sentence
    settles, since it is the same kind of moment.
  - **A CRM write is kept.** The stamp stops saying "written" and starts
    saying "kept by you", and the Keep control goes. Both happened between
    frames. The stamp is keyed on its own state, so React remounts it and the
    confirmation plays — **keyed on the state rather than a counter, so it
    changes exactly when the words do.** Verified: keeping one write remounts
    exactly one of the seven stamps.
  - **A queue row is deferred.** "Not now" removed the row between frames, so
    five deals became four with no account of which had gone. The row collapses
    and the next one from the overflow takes its slot.
  - **The table is re-ordered.** Sorting re-ran the entry stagger — nineteen
    rows fading up from nothing, which says "this table just arrived" when what
    happened is that rows you were reading MOVED. Measured 22 running
    animations on one header click, because moving a DOM node restarts its CSS
    animation. `RepPipeline` now measures every row before the sort and again
    after, and hands each the difference back as a transform to animate away.
    Measured after: **16 rows travel, and the arrival stagger is suppressed for
    the whole gesture** — a row cannot both be arriving and be moving from
    somewhere.

  **TWO CORRECTNESS NOTES, both about exits.** An exit animation cannot run on
  an element React has already unmounted, so the queue row marks itself as
  leaving and dispatches when it is done. That dispatch is a TIMER and not
  `onAnimationEnd`, for two reasons that are both correctness: under
  `prefers-reduced-motion` the exit animation is `none`, so the event never
  fires and the row would sit there having swallowed a click; and React's
  animation events bubble, so a descendant finishing anything during the
  leaving window would have dismissed the row early.

  **NO ANIMATION LIBRARY.** Every duration is one of the five existing tokens,
  which means the `prefers-reduced-motion` block that already zeroes those
  tokens turns all of this off without a second list to maintain. Transform and
  opacity only. A CSS transition is the right size of tool for a 200ms
  acknowledgement, and a 30-50KB runtime in a bundle that has to open from a
  USB stick is not.

  Verified: reduced motion returns **0 running animations** on all six moments
  and every one still works — the queue row still defers, the table still
  sorts; typecheck clean; 0 overlaps and no horizontal overflow across eight
  routes at rest; standalone rebuilt at 677 kB.

- **Phase 43 · THE "NEXT SCREEN" BUTTONS ARE GONE, and with them the last of
  the slideshow.** Three screens ended with a secondary button sitting on the
  ground under a full-width rule, walking the reviewer to whichever screen came
  next in the story: *See what Rohit gets* on the deal view, *See the same nine
  weeks, twice* on the correction, *Switch back to Priya, when it gets one
  wrong* on the queue.

  They were Phase 12's answer to dead ends and they were a narrator's voice
  inside the product. **A rep looking at her own deal is not offered a link to
  her manager's queue**, and a manager triaging his Monday is not offered one
  labelled with a rep's first name and a plot point. Every other sentence on
  these screens was swept for exactly this in Phase 37; these were the same
  fault wearing a button.

  The guided tour is the thing that walks somebody through the story and it has
  its own Back and Next, verified running all seven steps after the removal.
  Also removed: three now-unused `onNext` props and their wiring in `App.tsx`,
  and `.payback__next`, whose rule and margin nothing rendered any more.

  **WHAT IT COSTS, stated rather than discovered later.** `/compare` and
  `/rep/signal/:id/correct` now have **no entry point in the product outside
  the tour**. Both are story screens rather than places a rep navigates to, both
  are in the deck's deep-link list, and both are tour steps 4 and 7 — but a
  reviewer who takes *Explore on your own* will not find them. If either ever
  needs finding without the tour, that is the gap to close, and the answer is a
  real place in the navigation rather than a button at the foot of an unrelated
  screen.
