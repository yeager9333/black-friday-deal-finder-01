[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/yeager9333/black-friday-deal-finder-01/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/yeager9333/black-friday-deal-finder-01/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)

# DealHound — Real Black Friday 2026 Deals, Checked

DealHound is a static deal finder for Black Friday 2026. It lists 34 real
deals from Amazon, Walmart, Best Buy, Target, Dell and Samsung, each checked
at its store on Nov 27, 2026, with its sale price, usual price, discount,
savings, store link, check time, source — and an honest verdict on whether
the price is really a deal (all-time low, strong price, solid deal, or
routine sale, with the evidence for the call).

## Features

- **Search** deals by product, store or category
- **Filter** by category, store and minimum discount
- **Sort** by biggest discount %, biggest savings, price or name
- **Deal cards** showing store, sale vs. usual price, discount %, savings,
  verdict badge, check time, source and a link to the product at the store
- **Shareable filtered views** via URL parameters (`?q=&cat=&store=&min=&sort=`)
- Works on desktop and phone, fully offline — zero network requests, system
  fonts only, no build step

## How the deals were checked

Every price was read on Nov 27, 2026 from the store's own Black Friday ad
or from a deals source that names the store (9to5Mac, 9to5Google, TechSpot,
TechResearchOnline, AppleInsider, MacRumors, FINCHANNEL, TradingView,
DealNews, ClarkDeals). Each card names its source and check time. Prices
change fast on Black Friday — confirm the price at the store before buying.

## Run it

Serve `app/` with any static server, e.g.:

```sh
cd app && python3 -m http.server 8080
```

Then open http://localhost:8080. Or build the hand-in output:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `app/index.html` — page shell and controls
- `app/style.css` — all styling
- `app/deals.js` — the checked deal data
- `app/filters.js` — search, filter and sort logic
- `app/render.js` — deal cards, stats and results line
- `app/main.js` — wiring: controls, URL state, refresh
- `main.ts` — copies `app/` and `screenshots/` to `/output` and writes
  `dossier.json` with the vendored make.fun library
- `screenshots/` — renders of the site in a real browser

## License

MIT — see [LICENSE](LICENSE).
