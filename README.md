# Veloria National Statistics Office

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/stevewhy404/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/stevewhy404/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

The official statistics site for the fictional Republic of Veloria: population,
economy, jobs, education, health and prices, published by the Veloria National
Statistics Office. Every figure carries its source and year, every chart is
drawn by the site's own canvas code, and every control works.

## What it covers

- **Home** — headline figures (population 8.42m, GDP 96.4bn VEL, inflation 2.8%,
  unemployment 4.1%), GDP growth 2015–2025 with a line/bar toggle, latest releases,
  population by region.
- **Demographics** — population by year (year selector), age structure, regions
  with density.
- **Economy** — GDP and growth by year, GDP by sector, trade balance.
- **Employment** — unemployment 2015–2025, employment by sector.
- **Education** — enrolment and adult literacy 2015–2025.
- **Health** — life expectancy, infant mortality, hospital beds.
- **Prices** — CPI inflation 2015–2025 and price rises by spending group.
- **Data explorer** — search every headline indicator, filter by topic.

## Screenshots

`screenshots/` holds four real renders of the site in headless Chrome: the home
page (cover), the economy page, the prices page, and the home page at phone size
(390×844).

## How it is built

- Static files under `app/` — no build step, no network request, no external
  font or library. Open `app/index.html` in a browser or serve `app/` with any
  static server.
- `app/data.js` holds the dataset (one consistent, invented series for a
  fictional country, labelled with source and year throughout).
- `app/charts.js` draws line, bar, donut and horizontal-bar charts on canvas.
- `app/views.js` renders each hash-routed page; `app/main.js` wires navigation,
  controls and resize redraws.
- `main.ts` (Node 22) copies `app/` and `screenshots/` to `/output` and writes
  `/output/dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`.

## Run it

```sh
# serve the site locally
python3 -m http.server --directory app 8123
# build the hand-in (twice, to check it is byte-identical)
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
