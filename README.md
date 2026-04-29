# Tempus AI — Earnings Dashboard

Purpose-built investor dashboard for Tempus AI (TEM) before, during, and after earnings.

![TEM Earnings Dashboard](https://img.shields.io/badge/Tempus-TEM-bullish?style=for-the-badge)

## Features

- **Earnings Setup Score (0–100)** — Weighted composite of 8 key components
- **Key Metrics Table** — 30+ metrics across Revenue, Profitability, Segments, Ambry, Balance Sheet, and Sentiment
- **Insider Sales Monitor** — 90-day tracking with a Pressure Score (0–100)
- **Earnings Checklist** — Must-have / Bullish Surprises / Red Flags
- **Scenario Engine** — Enter actual results → get Bull/Base/Bear interpretation
- **Catalyst Timeline** — Past and upcoming catalysts with impact and direction
- **Red Flag Radar** — Spider chart + expandable risk detail cards
- **6 Charts** — Revenue, EBITDA, Segments, Gross Margin, Insider Sales, Score History
- **Earnings Call Notes** — Per-section editor with localStorage persistence
- **Manual Update Mode** — Edit any metric inline; data lives in a single TypeScript file

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Recharts**
- **Lucide Icons**

## Quick Start

```bash
cd ~/tempus-dashboard

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Main dashboard
│   ├── layout.tsx             # Root layout
│   └── globals.css           # Tailwind + custom styles
├── components/dashboard/
│   ├── Header.tsx
│   ├── EarningsSetupScore.tsx
│   ├── MetricsTable.tsx
│   ├── InsiderSalesMonitor.tsx
│   ├── EarningsChecklist.tsx
│   ├── ScenarioEngine.tsx
│   ├── CatalystTimeline.tsx
│   ├── RedFlagRadar.tsx
│   ├── ChartsGrid.tsx
│   └── NotesEditor.tsx
├── data/
│   └── mockData.ts            # All dashboard data (replace with real data here)
├── lib/
│   ├── dataService.ts        # API layer with mock fallback
│   ├── scoring.ts            # Score calculation logic
│   ├── scenarioEngine.ts     # Post-earnings scenario logic
│   └── utils.ts              # Formatters and helpers
└── types/
    └── index.ts              # All TypeScript interfaces
```

## Updating Data After Earnings

See **`DATA_UPDATE_README.md`** for full instructions.

In short: edit `src/data/mockData.ts` to update:

| What to update | What changes |
|----------------|-------------|
| `companyProfile` | Current price, market cap, status |
| `earningsSetupScore` | Component scores, explanations, trends |
| `financialMetrics` | All current values, thresholds, notes |
| `insiderSales` | Add new transactions, update risk levels |
| `catalysts` | Mark past catalysts, add new future catalysts |
| `risks` | Update severity, trend, evidence for each risk |
| `earningsHistory` | Add new quarter's actuals |
| `checklist` | Mark items as `seen` or `missed` |
| `notes` | Earnings call notes |
| Chart datasets | Update `revenueChart`, `ebitdaChart`, etc. |

## API Layer

All external API calls are isolated in `src/lib/dataService.ts`. Currently uses mock data. To add real APIs:

1. Uncomment and fill in the API call functions (`fetchStockPrice`, `fetchInsiderSales`, etc.)
2. The `loadDashboardData()` function will use real data when available and fall back to mock automatically

## Scoring Configuration

Weights are in `src/data/mockData.ts` → `scoringConfig`. To change how the score is calculated:

```typescript
export const scoringConfig: ScoreWeight[] = [
  { key: "revenue",        label: "...", weight: 20 }, // default: 20
  { key: "ebitda",         label: "...", weight: 20 }, // default: 20
  // ... edit weights here
];
```

Weight must sum to 100.

## Production Build

```bash
npm run build
npm start
```

## Disclaimer

For informational and educational purposes only. Not financial advice. Data may be delayed or inaccurate. Always do your own research.
