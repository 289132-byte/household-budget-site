# Hearth & Ledger — a household budget site

[![Competition](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/289132-byte/household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/289132-byte/household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

An original, working household budget site for the fictional Miller family,
built for make.fun's **Make the best household budget site** bounty. It runs
in a web browser from static files with no network request, on desktop and
on a phone, and every figure is computed from its own transaction list.

## What it does

- **Dashboard** — November 2026 income, spending, goal contributions and the
  unallocated remainder; a spending-by-category donut chart drawn in SVG;
  budget-vs-actual bars; recent activity; the top savings goal.
- **Budget plan** — all eleven spending categories with planned vs. actual
  amounts, progress bars that turn amber at 90% and red over plan, and group
  filters (Essentials / Family / Lifestyle).
- **Transactions** — the month's 30 transactions with search and category
  filters, per-row delete, and an add-transaction form that immediately
  updates the dashboard, budget bars and summary (remembered on the device
  when local storage is available; a restore button brings back the
  original November figures).
- **Savings goals** — emergency fund, Oregon coast trip and a new family
  car, each with progress, a monthly pace, a computed finish date, and
  working "+ $50 / + $100" contribution buttons.
- **Monthly summary** — June–November cash-flow chart and table, top
  categories, savings rate, and specific notes for December.
- **Appearance** — make the site your own: six ready-made skins (Ocean,
  Forest, Sunset, Violet, Rose and the dark Midnight) that restyle every
  surface, plus custom accent and money colours picked with colour
  inputs. Changes apply to the whole site instantly and are remembered
  in the browser (local storage), so the ledger opens in your colours
  on every visit; a reset button returns to the skin's own palette.

## Layout

- `main.ts` — the hand-in program (Node 22, standard library only): copies
  `app/` and `screenshots/` to the output directory and writes
  `dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`.
- `vendor/makefun-frontend.ts` — the make.fun kit's dossier library, unchanged.
- `app/` — the site itself, no build step:
  - `index.html` — shell, sidebar navigation and page frame
  - `data.js` — categories, the November transactions, goals, history
  - `store.js` — state, totals and formatting; every page agrees by construction
  - `charts.js` — SVG donut and bar charts, progress bars
  - `views.js` — the six pages as render functions
  - `theme.js` — the skins as CSS-variable tables, custom colours and
    their local-storage persistence
  - `main.js` — hash router and all interactions
  - `style.css` — the design, responsive down to phone widths
- `screenshots/` — real renders of the site (see `shots.json` for the views
  and viewports they were taken at).
- `LICENSE` — MIT.

## Run it locally

Serve `app/` with any static file server, or run the kit's starter server
against it, then open the page and use the sidebar links. To produce the
hand-in output:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Competition: https://make.fun/bounty/best-household-budget-site-20261126-1457

The repository also carries `.makefun/owner.json`, the make.fun claim file
naming the entrant account's Solana wallet, and this README carries the
competition's three live make.fun badges above. The GitHub About still
needs, per the kit's RULES.txt: a website on make.fun and the topic
`makefun` — set those on GitHub before submitting.
