# Hartono Household Budget

[![make.fun bounty](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Naonweh22/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Naonweh22/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

A household budget site for the fictional Hartono family, November 2026 — built for the [best household budget site bounty](https://make.fun/bounty/best-household-budget-site-20261126-1457) on make.fun.

## What it does

A working single-page site (hash routes, vanilla JS/CSS, no network requests, nothing fetched from another origin):

- **Dashboard** — income vs spending, money left to spend, savings-goal progress, a spending-by-category donut, recent transactions and upcoming bills.
- **Transactions** — the full table with working category and month filters, plus an add-transaction form that updates every total on the site.
- **Budgets** — a monthly limit per category with progress bars and working edit-budget controls.
- **Bills** — recurring bills with due dates and working mark-paid toggles.
- **Goals** — savings goals with progress and working contribute buttons (including quick $25 / $50 / $100).
- **Reports** — October vs November comparison charts, a category breakdown, and written insights about what changed.

Every figure is computed from one set of transactions, budgets, bills and goals in `app/data.js`, so no page can disagree with another. Changes are saved in the browser's localStorage; a reset link in the footer restores the November starting figures.

## Run it

Serve `app/` with any static server, e.g. `python3 -m http.server 8080` from `app/`, then open http://localhost:8080/.

## Hand in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `$MAKEFUN_OUTPUT_DIR` and writes `dossier.json` with the vendored make.fun library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots are real renders of the site in a browser; `shots.json` records which view and viewport each one shows.
