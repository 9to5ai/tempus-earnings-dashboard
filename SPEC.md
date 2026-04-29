# SPEC.md — Tempus AI Earnings Dashboard

## 1. Concept & Vision

A **purpose-built, professional investor dashboard** for Tempus AI (TEM) that answers one question: *is the earnings setup improving or deteriorating, and what medium-term metrics matter most?*

This is NOT a generic stock dashboard. Every element is designed for Tempus AI specifically — its bull case (Data & Applications as high-margin AI platform, diagnostics scale, partnership flywheel), its specific risks (insider selling, acquisition dependency, cash burn), and its upcoming catalysts (earnings, Investor Day).

**Feel:** Premium equity research terminal. Dark mode. Clean data density. Green/yellow/red signals that mean something to someone who actually follows this stock.

---

## 2. Design Language

- **Aesthetic:** Professional dark equity research terminal — think Bloomberg Terminal meets a modern SaaS dashboard. Dense but readable.
- **Color Palette:**
  - Background: `#0a0a0f` (near-black with slight blue)
  - Surface: `#13131a` (cards/panels)
  - Border: `#1e1e2e` (subtle dividers)
  - Text Primary: `#e4e4e7` (off-white)
  - Text Secondary: `#71717a` (muted gray)
  - Accent: `#6366f1` (indigo — score highlights)
  - Bullish: `#22c55e` (green)
  - Neutral: `#eab308` (yellow/amber)
  - Bearish: `#ef4444` (red)
  - Confidence High: `#22c55e`, Confidence Medium: `#eab308`, Confidence Low: `#ef4444`
- **Typography:** Inter for UI, JetBrains Mono for numbers/data. No decorative fonts.
- **Spatial System:** 4px base unit. Cards with 16–24px padding. Section spacing 32–48px.
- **Motion:** Minimal — subtle fade-ins on mount, score counter animation, chart transitions. No gratuitous animation.
- **Visual Assets:** Lucide icons, Recharts for all charts. Status badges as colored pills.

---

## 3. Layout & Structure

```
┌──────────────────────────────────────────────────────────────┐
│  HEADER: Ticker | Price | Market Cap | Days to Earnings     │
│           Investor Day | Status Badge | Last Updated         │
├──────────────────────────────────────────────────────────────┤
│  EARNINGS SETUP SCORE (0-100) — large, prominent            │
│  [Overall Score] [Component Breakdown Bars] [Band Label]     │
│  Bull / Base / Bear interpretation                           │
├──────────────────────────────────────────────────────────────┤
│  KEY METRICS TABLE                                           │
│  Grouped by: Revenue | Profitability | Segments | Ambry |    │
│  Balance Sheet | Market/Sentiment                            │
├─────────────────────────┬────────────────────────────────────┤
│  INSIDER SALES MONITOR │  EARNINGS PREVIEW CHECKLIST        │
│  (table + pressure     │  Must-Have | Bullish Surprises |    │
│   score 0-100)         │  Red Flags                         │
├─────────────────────────┴────────────────────────────────────┤
│  SCENARIO ENGINE                                             │
│  [Input Form] → [Beat/Miss/Meet] [Updated Score] [Readout] │
├──────────────────────────────────────────────────────────────┤
│  CATALYST TIMELINE (visual timeline)                         │
├──────────────────────────────────────────────────────────────┤
│  RED FLAG RADAR (spider/radar chart)                        │
├──────────────────────────────────────────────────────────────┤
│  CHARTS (2×3 grid)                                           │
│  Revenue | EBITDA | Segments | Gross Margin |               │
│  Insider Sales | Score Over Time | Price                     │
├──────────────────────────────────────────────────────────────┤
│  EARNINGS CALL NOTES (editable)                              │
└──────────────────────────────────────────────────────────────┘
```

- Responsive: stacks on mobile, grid on desktop.
- Sticky header with key quick-read data.

---

## 4. Features & Interactions

### Header / Situation Panel
- Displays: Company name, ticker TEM, current price, market cap, next earnings date, Investor Day date, days until each, overall status badge (Bullish/Neutral/Bearish/Watch Closely), last updated timestamp.
- Status badge color: Bullish=green, Neutral=yellow, Bearish=red, Watch Closely=indigo.

### Earnings Setup Score
- **Overall Score:** 0–100, displayed as large number with circular progress ring.
- **Score Bands:** 80–100=Strong Setup (green), 65–79=Constructive (light green), 50–64=Neutral (yellow), 35–49=Caution (orange), 0–34=High Risk (red).
- **Component Scores:** Each displayed as a horizontal bar, color-coded by score range.
- **Weights (configurable via `data/scoringConfig.ts`):**
  - Revenue growth & guidance credibility: 20%
  - Adjusted EBITDA / margin improvement: 20%
  - Data & Applications momentum: 15%
  - Diagnostics volume & Ambry integration: 15%
  - Cash burn / liquidity / dilution risk: 10%
  - Insider selling pressure: 10%
  - Price action / technical momentum: 5%
  - Catalyst strength: 5%
- **Bull/Base/Bear interpretation:** Three text blocks explaining each scenario given current score.
- **What changed since last update:** Delta indicators per component.

### Key Metrics Table
- **Columns:** Metric | Why It Matters | Current | Bullish Threshold | Bearish Threshold | Trend | Confidence | Notes
- **Row groups:** Revenue, Profitability, Segments, Ambry/Acquisition, Balance Sheet, Market/Sentiment
- **Trend arrows:** ↑ (green), → (yellow), ↓ (red)
- **Confidence:** ● High (green), ● Medium (yellow), ● Low (red)
- **Editable cells:** Current value cells are editable inline for manual updates.
- **Conditional coloring:** Bullish thresholds cell bg tint green, bearish red.

### Insider Sales Monitor
- Table: Date | Insider | Role | Shares | Value | Price Range | Plan Type | Ownership | Risk | Notes
- **Insider Selling Pressure Score (0–100):** Large display at top of section.
  - 0–25: Low concern (green)
  - 26–50: Moderate (yellow)
  - 51–75: Elevated (orange)
  - 76–100: High concern (red)
- **Factors:** Size vs ownership, frequency, founder/CEO link, pre-planned (reduces score), acceleration before earnings.
- Summary: Total shares sold (90d), total value, number of transactions, dominant insider.

### Earnings Preview Checklist
- Three categories: Must-Have | Bullish Surprises | Red Flags
- Each item is a checkbox with:
  - Description text
  - Status: Pending / Seen / Missed
  - Impact: High / Medium / Low
- Items marked manually after earnings call.

### Scenario Engine
- **Input fields (editable):** Actual Revenue | Consensus Revenue | Guidance | Actual EBITDA | Consensus EBITDA | Actual Net Loss | Diagnostics Rev | Data & Apps Rev | Gross Margin | Updated FY Guidance
- **Output:**
  - Beat / Meet / Miss badge per metric
  - Updated Earnings Setup Score (recalculated)
  - Bull/Base/Bear scenario label
  - Interpretation text block
- **Logic:** See Section 6 of requirements spec.

### Catalyst Timeline
- Visual vertical timeline with:
  - Date marker
  - Type badge (Earnings, Investor Day, Partnership, Clinical, Conference, Product, Guidance)
  - Description
  - Impact: Low/Medium/High (colored dot)
  - Direction: Bullish/Bearish/Mixed (colored badge)
  - Notes field
  - Link field
- Past catalysts above the "Today" line, future below.

### Red Flag Radar
- Spider/radar chart with 10 risk axes:
  1. Insider Selling
  2. Organic Growth Slowdown
  3. Acquisition Dependency
  4. Margin Quality
  5. Cash Burn / Dilution
  6. Accounting / Short-seller Concerns
  7. Data & Applications Deceleration
  8. Competitive Pressure
  9. Reimbursement / Regulatory
  10. Valuation Risk
- Each axis: Severity 1–5, Trend arrow (improving/stable/worsening)
- Color: Green (1–2), Yellow (3), Red (4–5)
- Below chart: expandable cards per risk with Evidence | Mitigants | What Would Change My Mind

### Charts (Recharts)
- **Revenue Trend:** Line chart, quarterly, with consensus overlay
- **Adjusted EBITDA Trend:** Line chart, quarterly, with margin % secondary axis
- **Segment Revenue Split:** Stacked bar chart (Diagnostics blue, Data & Apps purple)
- **Gross Margin Trend:** Line chart, quarterly
- **Insider Sales Over Time:** Bar chart, monthly, color-coded by insider type
- **Earnings Setup Score Over Time:** Line chart with score bands (colored zones)
- **Share Price Trend:** Line chart (if data available, else placeholder with "No data" state)

### Earnings Call Notes
- Text area for free-form notes, grouped by:
  - Management Commentary
  - Q&A Highlights
  - Bullish Takeaways
  - Bearish Takeaways
  - Key Quotes
- Auto-saves to localStorage.

---

## 5. Component Inventory

| Component | States | Notes |
|-----------|--------|-------|
| `Header` | default | Sticky, shows live data |
| `EarningsSetupScore` | loading, default, updated | Animated score counter |
| `ComponentScoreBar` | bullish/neutral/bearish | Horizontal bar with label |
| `MetricsTable` | default, editing | Grouped rows, inline edit |
| `InsiderSalesTable` | default | Sortable, pressure score |
| `Checklist` | pending/seen/missed per item | Checkbox group |
| `ScenarioEngine` | default, calculated | Form + output |
| `CatalystTimeline` | past/future | Vertical timeline |
| `RedFlagRadar` | default | Radar chart + detail cards |
| `Chart` (reusable) | loading, data, no-data | Wraps Recharts |
| `NotesEditor` | default | Textarea with sections |
| `StatusBadge` | bullish/neutral/bearish/watch | Colored pill |
| `ScoreRing` | 0-100 | SVG circular progress |
| `EditableCell` | view/edit mode | Click to edit |
| `PressureScore` | 0-100 | Large number + color |

---

## 6. Technical Approach

### Framework
- **Next.js 14** with App Router
- **TypeScript** strict mode
- **Tailwind CSS** for styling
- **shadcn/ui** for base components (Card, Table, Badge, Button, Input, Textarea, Tabs, Dialog)
- **Recharts** for all charts

### Data Architecture
```
src/
├── app/
│   ├── page.tsx              # Main dashboard
│   ├── layout.tsx            # Root layout with dark theme
│   └── globals.css           # Tailwind + custom CSS vars
├── components/
│   ├── dashboard/
│   │   ├── Header.tsx
│   │   ├── EarningsSetupScore.tsx
│   │   ├── ComponentScoreBar.tsx
│   │   ├── MetricsTable.tsx
│   │   ├── InsiderSalesMonitor.tsx
│   │   ├── EarningsChecklist.tsx
│   │   ├── ScenarioEngine.tsx
│   │   ├── CatalystTimeline.tsx
│   │   ├── RedFlagRadar.tsx
│   │   ├── ChartsGrid.tsx
│   │   └── NotesEditor.tsx
│   └── ui/                   # shadcn components
├── data/
│   ├── companyProfile.ts      # companyProfile object
│   ├── earningsEvents.ts     # earningsEvents array
│   ├── financialMetrics.ts   # financialMetrics object
│   ├── segmentMetrics.ts     # segmentMetrics array
│   ├── insiderSales.ts       # insiderSales array
│   ├── catalysts.ts          # catalysts array
│   ├── risks.ts              # risks array
│   ├── scoringConfig.ts      # scoringConfig with weights
│   ├── scenarioInputs.ts     # scenarioInputs object
│   ├── notes.ts              # earningsCallNotes object
│   └── mockData.ts           # All mock data combined + generator
├── lib/
│   ├── scoring.ts            # Score calculation logic
│   ├── scenarioEngine.ts     # Scenario analysis logic
│   ├── dataService.ts       # API layer with mock fallback
│   └── utils.ts              # Formatters, helpers
└── types/
    └── index.ts              # All TypeScript interfaces
```

### Data Model Types

```typescript
interface CompanyProfile {
  name: string; ticker: string; exchange: string;
  currentPrice: number; marketCap: string; sharesOutstanding: number;
  nextEarningsDate: string; investorDayDate: string;
  currentStatus: 'Bullish' | 'Neutral' | 'Bearish' | 'Watch closely';
  lastUpdated: string;
}

interface ScoringConfig {
  weights: Record<string, number>; // sum = 100
  thresholds: Record<string, { bull: number; bear: number }>;
}

interface ComponentScore {
  name: string; score: number; weight: number;
  explanation: string; trend: 'improving' | 'stable' | 'worsening';
  previousScore?: number;
}

interface FinancialMetric {
  id: string; category: string; name: string;
  whyItMatters: string; currentValue: string;
  bullishThreshold: string; bearishThreshold: string;
  trend: 'up' | 'down' | 'neutral'; confidence: 'high' | 'medium' | 'low';
  notes: string;
}

interface InsiderSale {
  date: string; insiderName: string; role: string;
  sharesSold: number; valueSold: number; priceRange: string;
  planType: '10b5-1' | 'Rule 144' | 'Open Market' | 'Unknown';
  remainingOwnership?: string; riskLevel: 'Low' | 'Medium' | 'High';
  notes: string;
}

interface Catalyst {
  date: string; type: string; description: string;
  impact: 'Low' | 'Medium' | 'High';
  direction: 'Bullish' | 'Bearish' | 'Mixed';
  notes: string; link?: string;
}

interface Risk {
  category: string; severity: 1 | 2 | 3 | 4 | 5;
  trend: 'improving' | 'stable' | 'worsening';
  evidence: string; mitigants: string; whatWouldChangeMind: string;
}

interface EarningsEvent {
  date: string; type: 'Q1' | 'Q2' | 'Q3' | 'Q4' | 'Investor Day';
  actualRevenue?: number; consensusRevenue?: number;
  actualEbitda?: number; consensusEbitda?: number;
  actualLoss?: number; guidance?: string;
  diagnosticsRevenue?: number; dataAppsRevenue?: number;
  grossMargin?: number; notes?: string;
}

interface ChartDataPoint {
  date: string; value: number; label?: string;
}
```

### Scoring Algorithm

```
EarningsSetupScore = Σ (component_score × component_weight / 100)

component_score = calculated from metric ranges:
  Revenue growth: >40% = 100, 30-40% = 80, 20-30% = 60, 10-20% = 40, <10% = 20
  EBITDA margin: >15% = 100, 10-15% = 80, 5-10% = 60, 0-5% = 40, negative = 20
  Data & Apps growth: >50% = 100, 30-50% = 80, 15-30% = 60, 5-15% = 40, <5% = 20
  Diagnostics growth: >20% = 100, 15-20% = 80, 10-15% = 60, 5-10% = 40, <5% = 20
  Cash burn: reducing = 100, stable = 60, increasing = 20
  Insider pressure: none = 100, low = 75, medium = 50, high = 25, severe = 0
  Price action: uptrend = 100, neutral = 60, downtrend = 20
  Catalysts: strong = 100, moderate = 70, low = 40, none = 10
```

### API Layer Pattern

```typescript
// lib/dataService.ts
// All external API calls go here
// If API unavailable, return mock data
// Easy to swap real API for mock

export async function fetchStockData(ticker: string): Promise<StockData> {
  try {
    // Try Alpha Vantage / Yahoo Finance / etc.
    return await realApiCall(ticker);
  } catch {
    return MOCK_STOCK_DATA;
  }
}
```

### Manual Update Flow
1. All data in `/data/*.ts` files — edit directly or via in-app form.
2. In-app editing: clicking a metric cell enters edit mode → saves to localStorage → also outputs JSON patch user can copy back into the file.
3. README explains how to update each data file after earnings.

---

## 7. File Outputs

- Full Next.js project in `~/tempus-dashboard/`
- `README.md` — how to run
- `DATA_UPDATE_README.md` — how to update data after earnings
- All mock data populated with plausible Tempus AI figures
- No placeholder components
- No broken imports
