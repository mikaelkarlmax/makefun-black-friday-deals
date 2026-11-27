# Black Friday Deal Finder 2026

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/mikaelkarlmax/makefun-black-friday-deals/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/mikaelkarlmax/makefun-black-friday-deals/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)

A Black Friday 2026 deal finder with **48 verified deals from 8 stores** — every price checked by hand on 27 Nov 2026, after the competition opened. Each deal shows the sale price, the usual price, the discount % (computed from the two prices, never copied from a badge), an honest verdict (**NEW LOW / STRONG / ROUTINE / INFLATED**), the check time, the source, and a link to the store.

## What it does

- **All deals** (`#/`) — search by product or store, filter by category, store, minimum discount (20/30/40/50%), sort by discount %, savings $, or lowest price, and a "Only NEW LOW" toggle. Every control really works.
- **Best deals** (`#/best`) — new all-time lows first, sorted by biggest discount, with a 40%-or-more filter on by default.
- **Compare stores** (`#/compare`) — six products sold at 2–3 stores, lined up so you can see who is actually cheapest (e.g. AirPods Pro 3 at $149.99 everywhere, Dyson V9 at $270 at three stores).
- **How we check** (`#/method`) — how prices were verified, how the discount is calculated, and what each verdict means.

## Headline numbers (computed at runtime from the data)

48 verified deals · 8 stores · 10 categories · 25 new all-time lows · 1 deal flagged INFLATED (its was-price was raised before the sale). Total savings across all deals and the average discount are computed live in the page header — they can never disagree with the cards below them.

## How prices were verified

Every price was read on 27 Nov 2026 from a retailer page or a deals roundup that names the retailer and the price: Tom's Guide (live 27 Nov), MacRumors (live 27 Nov), TradingView/Benzinga, Yahoo Shopping, DealNews, NerdSnack, GamesRadar, Walmart's own Black Friday page. A deal that could not be verified was dropped, not guessed. Prices change — verify at the store before buying.

## Run it

Static site, no build step, no network calls, no framework. Serve `app/` with any static server (e.g. `python3 -m http.server` inside `app/`) and open `index.html`.

## Build the bundle

`main.ts` (Node 22, stdlib only) copies `app/` + `screenshots/` to the output directory and writes `dossier.json` via the kit's `buildDossier`:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

Two runs produce byte-identical output.
