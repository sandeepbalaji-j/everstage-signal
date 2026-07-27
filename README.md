# Everstage Signal

An interactive design prototype for a fourth Everstage product, alongside Incentives,
CPQ and Planning: an AI layer that reads the calls, email and calendar a sales team
already generates, and surfaces what matters **to the rep first**.

**Live:** https://sandeepbalaji-j.github.io/everstage-signal/

Twelve screens follow one deal — Sundaram Logistics, ₹72,00,000, lost over nine weeks
because a competitor was named for four seconds at 00:31:47 on a Friday and nobody
heard it. Priya sees the signal the afternoon it exists, with the receipt attached,
and chooses how it travels but not whether.

Start the guided tour from the opening card, or explore straight away — every screen
has its own address and none of them needs the tour to be reachable.

## Reading it without a build step

`everstage-signal.html` is the whole prototype in one self-contained file. Open it
directly — no server, no Node, no network. It is the same file `docs/index.html`
serves as the live site.

## Running the source

```bash
npm install
npm run dev              # http://localhost:5173
```

```bash
npm run build            # tsc -b && vite build
npm run build:standalone # also rewrites everstage-signal.html and docs/index.html
npm run typecheck
```

## Layout

| Path | What it is |
|---|---|
| `src/` | The application — screens, primitives, fixtures, and the token layer |
| `src/data/` | Every name, date and figure in the prototype. Nothing is placeholder |
| `src/styles/tokens.css` | Single source of truth for every value. No component holds a hex |
| `everstage-signal.html` | The standalone build, for sending or opening from a USB stick |
| `docs/index.html` | The same build. GitHub Pages serves this folder |
| `docs/thinking.md` | The written argument — problem, assumptions, scope, AI, trade-offs |
| `index.html` | Vite's dev entry, not the deployed page |
| `CLAUDE.md` | Design constraints and the full phase log |

`specimen.html`, `gallery.html` and `screens.html` at the root are legacy static
mirrors from before there was a Node runtime on the build machine. They are several
directions out of date and are not maintained — `#/tokens` is the live specimen sheet.

## The design system

**Cockpit**: a cool grey ground that is never content, white panels with hairline
edges that always are, a teal accent that appears only where you can act, and an
amber reserved for elapsed and remaining time. Three voices — Schibsted Grotesk,
Inter, IBM Plex Mono, all self-hosted so the standalone file works offline.

What it refuses is the point: **no health scores, no colour-coded rows, no
red/amber/green on any deal.** Risk is communicated through evidence and typography.
Commit differs from Best Case by weight and fill, never by hue.
