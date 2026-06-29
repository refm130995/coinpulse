# CoinPulse

A live cryptocurrency market tracker built with React and TypeScript. Shows the top coins by market cap with 7-day sparklines, auto-refreshing every minute. Data from the public CoinGecko API — no key required.

**Live demo:** https://refm130995.github.io/coinpulse/

![React](https://img.shields.io/badge/React-18-149eca?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![Recharts](https://img.shields.io/badge/Recharts-2-22b5bf)

---

## Features

- **Top 25 coins** by market cap: price, 24h change, market cap.
- **7-day sparklines** (Recharts), coloured by trend.
- **Auto-refresh** every 60s, with the last update time shown.
- **Instant filter** by name or symbol.
- **Resilient refresh** — a failed background refresh keeps the last good data on screen instead of flashing an error.
- Responsive table, tabular-aligned numbers, locale-aware currency formatting.

## Implementation notes

| Concern | Approach |
|---------|----------|
| Polling | `setInterval` refresh + initial `AbortController`-guarded fetch, both cleaned up on unmount |
| Stale-on-error | On a failed refresh the previous `success` state is preserved |
| Formatting | `Intl.NumberFormat` for prices; compact T/B/M for market cap |
| Performance | Each `Sparkline` is `React.memo`-wrapped; filtering is memoised |

## Project structure

```
src/
├── components/
│   ├── CoinRow.tsx
│   └── Sparkline.tsx
├── api.ts           # CoinGecko markets endpoint
├── format.ts        # price / market-cap / percent formatters
├── types.ts
├── App.tsx
└── index.css
```

## Run locally

```bash
npm install
npm run dev
npm run build
```

Deployed to GitHub Pages via GitHub Actions on every push to `main`.
