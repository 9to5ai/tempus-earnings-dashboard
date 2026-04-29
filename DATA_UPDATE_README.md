# Data Update Guide — Tempus AI Earnings Dashboard

This guide explains how to update all dashboard data after Tempus AI's Q1 2026 earnings (or any future earnings).

All data lives in a single file: **`src/data/mockData.ts`**.

---

## Step 1: Understand the Data File

The file is organized into named exports. Each section corresponds to a dashboard component:

```typescript
// All exports in src/data/mockData.ts
export const companyProfile = { ... }
export const scoringConfig = [ ... ]
export const earningsSetupScore = { ... }
export const financialMetrics = [ ... ]
export const insiderSales = [ ... ]
export const insiderPressure = { ... }
export const catalysts = [ ... ]
export const risks = [ ... ]
export const earningsHistory = [ ... ]
export const checklist = [ ... ]
export const scenarioInputs = { ... }
export const notes = { ... }
export const scoreHistory = [ ... }
export const revenueChart = { ... }
export const ebitdaChart = { ... }
export const segmentChart = { ... }
export const grossMarginChart = { ... }
export const insiderSalesChart = { ... }
export const scoreHistoryChart = { ... }
```

---

## Step 2: Update Company Profile

```typescript
export const companyProfile: CompanyProfile = {
  name: "Tempus AI",
  ticker: "TEM",
  exchange: "NASDAQ",
  currentPrice: 52.40,       // ← Update with post-earnings price
  marketCap: "$8.8B",        // ← Recalculate if shares outstanding changed
  sharesOutstanding: 169.7,
  nextEarningsDate: "2026-08-07",  // ← Update to Q2 2026 earnings
  investorDayDate: "2026-06-15",   // ← Unchanged
  currentStatus: "Bullish",         // ← Update: Bullish / Neutral / Bearish / Watch closely
  lastUpdated: "2026-05-09T08:00:00Z", // ← Today's date
};
```

---

## Step 3: Update Earnings Setup Score

Update the `earningsSetupScore` object after reviewing Q1 actuals:

```typescript
export const earningsSetupScore: EarningsSetupScore = {
  overall: 72,        // ← Recalculate using the scoring logic in lib/scoring.ts
  band: "Constructive", // ← Or "Strong setup", "Neutral", "Caution", "High risk"
  // Update bull/base/bear interpretations based on what actually happened
  bullInterpretation: "...",
  baseInterpretation: "...",
  bearInterpretation: "...",
  components: [
    {
      name: "Revenue Growth & Guidance",
      key: "revenue",
      score: 75,   // ← Update: recalculate from actual revenue growth
      weight: 20,
      explanation: "Q1 revenue of $X was a X% beat. Guidance raised to $X. ...",
      trend: "improving", // ← improving / stable / worsening vs last quarter
      previousScore: 65,  // ← Copy the previous score here so delta is shown
    },
    // ... update all 8 components
  ],
  lastUpdated: "2026-05-09T08:00:00Z",
};
```

**How to recalculate scores:**

| Component | Q1 Metric to Check | Scoring Rule |
|-----------|-------------------|-------------|
| Revenue Growth | Q1 revenue growth % YoY | >30% = 80, 20-30% = 60, 10-20% = 40 |
| EBITDA Margin | Q1 adj. EBITDA margin % | >12% = 80, 8-12% = 60, 4-8% = 40 |
| Data & Apps | Q1 Data & Apps growth % YoY | >45% = 100, 30-45% = 80, 15-30% = 60 |
| Diagnostics | Q1 Diagnostics growth % YoY | >20% = 80, 15-20% = 60, 10-15% = 40 |
| Cash Burn | FCF vs prior quarter | Improving = 100, Stable = 60, Worsening = 20 |
| Insider Selling | Updated pressure score | No sales = 100, Low = 75, High = 25 |
| Price Action | Price change 1d, 1wk, 1mo post-earnings | Uptrend = 100, Neutral = 60 |
| Catalysts | New catalysts added | Score based on count and quality |

---

## Step 4: Update Financial Metrics

Find each `MetricRow` and update `currentValue`. Also update `trend`, `confidence`, and `notes` where relevant:

```typescript
{
  id: "total-revenue",
  category: "Revenue",
  name: "Total Revenue",
  whyItMatters: "...",           // ← Usually unchanged
  currentValue: "$285M (Q1 2026)", // ← UPDATE with actual Q1 figure
  bullishThreshold: ">$290M",      // ← Update based on what beat looks like
  bearishThreshold: "<$270M",      // ← Update based on what miss looks like
  trend: "up",                    // ← Update: up / down / neutral
  confidence: "high",             // ← Update: high / medium / low
  notes: "Q1 beat driven by...".  // ← UPDATE with your analysis
},
```

**Key metrics to update after Q1 earnings:**

| Section | Metrics to Update |
|---------|-----------------|
| Revenue | Total Revenue, YoY Growth, Organic Growth, vs Consensus, vs Guidance |
| Profitability | Adj. EBITDA, EBITDA Margin, Net Loss, Gross Margin, FCF |
| Segments | Diagnostics Rev, Diagnostics Growth, Data & Apps Rev, Data & Apps Growth, Biopharma Partnerships |
| Ambry | Ambry Contribution, Cross-Sell Evidence, Integration Costs |
| Balance Sheet | Cash, Debt, Runway (if changed) |
| Sentiment | Insider Sales, Founder Sales, Estimate Revisions, Short Interest, Price Changes, Volume |

---

## Step 5: Update Insider Sales

Add new transactions and recalculate the pressure score:

```typescript
export const insiderSales: InsiderSale[] = [
  // Add new transactions at the TOP (most recent first)
  {
    id: "sale-new-1",
    date: "2026-05-12",         // ← New sale date
    insiderName: "Sarah Chen",
    role: "CFO",
    sharesSold: 95_000,         // ← Update
    valueSold: 5_120_000,       // ← Update
    priceRange: "$53.80 - $54.20",
    planType: "10b5-1",
    isFounderOrCEO: false,
    remainingOwnership: "~315,000 shares remaining",
    riskLevel: "Low",           // ← Re-assess
    notes: "Post-earnings 10b5-1 sale. Normal diversification.",
  },
  // ... existing sales ...
];

export const insiderPressure: InsiderPressureScore = {
  score: 45,                    // ← Recalculate based on updated sales
  totalSharesSold90d: 850_000,  // ← Sum all sales in last 90 days
  totalValueSold90d: 42_000_000,
  transactionCount: 5,
  dominantInsider: "Co-Founder / Precision Health Trust ($18.5M)",
  summary: "...",
};
```

---

## Step 6: Update Catalysts

Mark past catalysts as `isPast: true` and add new future catalysts:

```typescript
export const catalysts: Catalyst[] = [
  // Mark Q1 earnings as past
  {
    id: "cat-2",
    date: "2026-05-08",
    type: "Earnings",
    description: "Q1 2026 Earnings Release",
    impact: "High",
    direction: "Bullish", // ← Update based on results
    notes: "Revenue beat by X%. Data & Apps at $X (+X% YoY). Guidance maintained.",
    isPast: true,         // ← Change from false to true
  },
  // Add Investor Day (now upcoming if before June 15)
  {
    id: "cat-new-investor-day",
    date: "2026-06-15",
    type: "Investor Day",
    description: "Tempus AI Full-Day Investor Day",
    impact: "High",
    direction: "Bullish",
    notes: "Management to present 3-year targets. Watch for Data & Applications platform targets and margin framework.",
    isPast: false,
  },
  // Add ASCO results
  {
    id: "cat-new-asco",
    date: "2026-06-01",
    type: "Conference",
    description: "ASCO 2026 — Tempus AI Abstract Presentations",
    impact: "Medium",
    direction: "Bullish",
    notes: "3 abstracts presented on clinical AI workflow ROI in oncology.",
    isPast: false,
  },
];
```

---

## Step 7: Update Risks

Review each risk and update severity, trend, evidence, and notes:

```typescript
{
  id: "risk-7",
  category: "Data & Apps Deceleration",
  name: "Data & Applications Segment Deceleration",
  severity: 2,   // ← 1-5: 1-2=green, 3=yellow, 4-5=red
  trend: "stable",  // ← improving / stable / worsening
  evidence: "Q1 Data & Apps at $74M (+44% YoY). Acceleration continues.",
  mitigants: "New Nexus 3.0 platform, strong biopharma pipeline.",
  whatWouldChangeMind: "Data & Apps growth falling below 30% would be a red flag.",
},
```

---

## Step 8: Update Earnings History

```typescript
export const earningsHistory: EarningsEvent[] = [
  // Add Q1 2026 as the NEW entry at the top
  {
    id: "q1-2026",
    date: "2026-05-08",
    type: "Q1",
    actualRevenue: 282,           // ← Actual Q1 revenue
    consensusRevenue: 278,         // ← Consensus from before earnings
    actualEbitda: 30,             // ← Actual Q1 EBITDA
    consensusEbitda: 28,           // ← Consensus EBITDA
    actualLoss: -38,              // ← Actual GAAP net loss
    diagnosticsRevenue: 208,      // ← Segment breakdown
    dataAppsRevenue: 74,          // ← Segment breakdown
    grossMargin: 58.1,            // ← Actual gross margin
    guidance: "$1.16-1.18B",      // ← Old guidance
    updatedGuidance: 1190,        // ← New guidance (if raised)
    beatMissMeet: "Beat",         // ← Beat / Meet / Miss
    notes: "Strong quarter. Revenue beat, EBITDA beat, guidance raised to $1.19B.",
  },
  // Keep existing Q4 2025, Q3 2025, etc.
  { ... q4_2025 entry ... },
  { ... q3_2025 entry ... },
];
```

---

## Step 9: Update Checklist

Mark items as `seen` (positive happened) or `missed` (negative or didn't happen):

```typescript
export const checklist: ChecklistItem[] = [
  {
    id: "chk-1",
    category: "must-have",
    description: "Reaffirm or raise FY2026 revenue guidance",
    impact: "High",
    status: "seen",     // ← UPDATE: pending / seen / missed
    // If guidance was RAISED, mark as "seen"
    // If guidance was CUT, mark as "missed"
  },
  {
    id: "chk-16",
    category: "red-flag",
    description: "Data & Applications growth <30% YoY",
    impact: "High",
    status: "seen",     // ← Q1 Data & Apps was 44% — not a concern, mark as "seen"
    // (It was seen as NOT happening — positive)
  },
  // ... update all checklist items
];
```

---

## Step 10: Update Notes

```typescript
export const notes: EarningsCallNotes = {
  managementCommentary: "Management highlighted Data & Apps as the key growth driver...",
  qaHighlights: "Analyst asked about Ambry integration timeline. CFO answered...",
  bullishTakeaways: "Revenue beat, EBITDA beat, guidance raised...",
  bearishTakeaways: "Insider selling continues. Gross margin expansion slower than expected...",
  keyQuotes: "\"Data & Applications is our highest-margin, fastest-growing segment.\" — CEO",
  lastUpdated: "2026-05-09T08:00:00Z",
};
```

---

## Step 11: Update Chart Data

Append the new quarter to each chart's data array:

```typescript
export const revenueChart: ChartDataset = {
  id: "revenue",
  title: "Revenue Trend ($M)",
  type: "line",
  data: [
    // ... existing quarters ...
    // ADD: Q1 2026 actual
    { date: "Q1 2026",    value: 282, secondaryValue: null },
    // ADD: Q2 2026E consensus/estimate
    { date: "Q2 2026E",   value: 295, secondaryValue: null },
  ],
};
```

Do the same for `ebitdaChart`, `segmentChart`, `grossMarginChart`, `insiderSalesChart`, and `scoreHistoryChart`.

---

## Step 12: Update Score History

```typescript
export const scoreHistory: ScoreHistoryPoint[] = [
  // Add new entry at the TOP
  {
    date: "2026-05-09",
    score: 72,            // ← The updated earningsSetupScore.overall
    band: "Constructive",
    note: "Post-Q1 2026 earnings — beat and raise. Data & Apps acceleration continues.",
  },
  // Keep existing entries
  { date: "2026-04-29", score: 62, band: "Neutral", note: "..." },
  { date: "2026-02-15", score: 65, band: "Constructive", note: "..." },
];
```

---

## Step 13: Rebuild

```bash
cd ~/tempus-dashboard
npm run build
# or for dev mode:
npm run dev
```

---

## Workflow After Each Earnings

1. `src/data/mockData.ts` — update all data
2. `npm run build` — verify no errors
3. Dashboard reflects new data

Total update time: ~15-30 minutes depending on how much analysis you want to write.
