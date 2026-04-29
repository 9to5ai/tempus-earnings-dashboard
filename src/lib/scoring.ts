// ============================================================
// Scoring Engine — Tempus AI Earnings Setup Score
// ============================================================
//
// The Earnings Setup Score is a weighted composite of 8 components.
// Each component maps to a 0-100 score based on metric thresholds.
//
// Score Bands:
//   80–100: Strong setup (bullish)
//   65–79:  Constructive (mildly bullish)
//   50–64:  Neutral
//   35–49:  Caution (bearish lean)
//    0–34:  High risk
//
// Component scoring functions take raw metric values and return 0-100.
// ============================================================

import type {
  ComponentScore,
  EarningsSetupScore,
  InsiderPressureScore,
  ScoreWeight,
  ScoreBand,
  MetricRow,
} from "@/types";

// ---------- Band Helpers ----------

export function getScoreBand(score: number): ScoreBand {
  if (score >= 80) return "Strong setup";
  if (score >= 65) return "Constructive";
  if (score >= 50) return "Neutral";
  if (score >= 35) return "Caution";
  return "High risk";
}

export function getScoreColor(score: number): string {
  if (score >= 80) return "#22c55e"; // bullish green
  if (score >= 65) return "#4ade80"; // light green
  if (score >= 50) return "#eab308"; // yellow
  if (score >= 35) return "#f97316"; // orange
  return "#ef4444"; // red
}

export function getBandColor(band: ScoreBand): string {
  switch (band) {
    case "Strong setup": return "#22c55e";
    case "Constructive": return "#4ade80";
    case "Neutral":      return "#eab308";
    case "Caution":      return "#f97316";
    case "High risk":    return "#ef4444";
  }
}

export function getTrendColor(trend: "improving" | "stable" | "worsening"): string {
  switch (trend) {
    case "improving": return "#22c55e";
    case "stable":    return "#71717a";
    case "worsening": return "#ef4444";
  }
}

// ---------- Component Score Calculations ----------
// Each function returns 0-100 based on metric input.
// These are the "model" — weights are configured separately.

// Revenue growth scoring: >40% = 100, 30-40% = 80, 20-30% = 60, 10-20% = 40, <10% = 20
function scoreRevenueGrowth(growth: number): number {
  if (growth >= 40) return 100;
  if (growth >= 30) return 80;
  if (growth >= 20) return 60;
  if (growth >= 10) return 40;
  return 20;
}

// EBITDA margin scoring: >15% = 100, 10-15% = 80, 5-10% = 60, 0-5% = 40, negative = 20
function scoreEbitdaMargin(margin: number): number {
  if (margin >= 15) return 100;
  if (margin >= 10) return 80;
  if (margin >= 5)  return 60;
  if (margin >= 0)  return 40;
  return 20;
}

// Data & Apps growth scoring: >50% = 100, 30-50% = 80, 15-30% = 60, 5-15% = 40, <5% = 20
function scoreDataAppsGrowth(growth: number): number {
  if (growth >= 50) return 100;
  if (growth >= 30) return 80;
  if (growth >= 15) return 60;
  if (growth >= 5)  return 40;
  return 20;
}

// Diagnostics growth scoring: >25% = 100, 20-25% = 80, 15-20% = 60, 10-15% = 40, <10% = 20
function scoreDiagnosticsGrowth(growth: number): number {
  if (growth >= 25) return 100;
  if (growth >= 20) return 80;
  if (growth >= 15) return 60;
  if (growth >= 10) return 40;
  return 20;
}

// Cash burn trend: reducing = 100, stable = 60, increasing = 20
function scoreCashBurnTrend(
  currentBurn: number,
  priorBurn: number
): number {
  if (currentBurn < priorBurn) return 100; // improving
  if (currentBurn === priorBurn) return 60; // stable
  return 20; // worsening
}

// Insider pressure scoring: 0 = no concern (100), low = 75, medium = 50, high = 25, severe = 0
function scoreInsiderPressure(pressureScore: number): number {
  if (pressureScore <= 25) return 100; // low concern
  if (pressureScore <= 50) return 75; // moderate
  if (pressureScore <= 65) return 50; // elevated
  if (pressureScore <= 80) return 25; // high
  return 0;                            // severe
}

// Price action: uptrend = 100, neutral = 60, downtrend = 20
function scorePriceAction(
  change1m: number,
  change3m: number
): number {
  if (change1m > 5 && change3m > 10) return 100;
  if (change1m > 0 && change3m > 0) return 75;
  if (change1m > -5 && change3m > -10) return 60;
  if (change1m > -10 && change3m > -15) return 40;
  return 20;
}

// Catalyst strength: strong = 100, moderate = 70, low = 40, none = 10
function scoreCatalystStrength(
  hasUpcomingEarnings: boolean,
  hasInvestorDay: boolean,
  hasConference: boolean,
  hasPartnershipPipeline: boolean
): number {
  let score = 10; // base (has some awareness)
  if (hasUpcomingEarnings) score += 30;
  if (hasInvestorDay) score += 25;
  if (hasConference) score += 20;
  if (hasPartnershipPipeline) score += 15;
  return Math.min(score, 100);
}

// ---------- Main Scoring Function ----------

export function calculateEarningsSetupScore(
  metrics: MetricRow[],
  insiderPressureScore: number,
  priceChange1m: number,
  priceChange3m: number,
  hasInvestorDay: boolean,
  hasConference: boolean,
  hasPartnershipPipeline: boolean,
  weights: ScoreWeight[],
  previousScore?: EarningsSetupScore
): EarningsSetupScore {
  // Extract key metrics by ID
  const m = (id: string): string =>
    metrics.find((r) => r.id === id)?.currentValue ?? "0";

  // Parse revenue growth % from currentValue string
  const parseGrowth = (value: string): number => {
    const match = value.match(/([\d.]+)%/);
    return match ? parseFloat(match[1]) : 0;
  };

  // Parse EBITDA margin %
  const parseMargin = (value: string): number => {
    const match = value.match(/([\d.]+)%/);
    return match ? parseFloat(match[1]) : 0;
  };

  const revGrowth = parseGrowth(m("revenue-growth"));
  const ebitdaMargin = parseMargin(m("ebitda-margin"));
  const dataAppsGrowth = parseGrowth(m("data-apps-growth"));
  const diagGrowth = parseGrowth(m("diagnostics-growth"));
  const cashBurnTrendScore = scoreCashBurnTrend(170, 200); // hardcoded for now
  const insiderScore = scoreInsiderPressure(insiderPressureScore);
  const priceScore = scorePriceAction(priceChange1m, priceChange3m);
  const catalystScore = scoreCatalystStrength(
    true, hasInvestorDay, hasConference, hasPartnershipPipeline
  );

  const componentScores: ComponentScore[] = [
    {
      name: "Revenue Growth & Guidance",
      key: "revenue",
      score: scoreRevenueGrowth(revGrowth),
      weight: weights.find((w) => w.key === "revenue")?.weight ?? 20,
      explanation: "",
      trend: "stable",
    },
    {
      name: "EBITDA / Margin",
      key: "ebitda",
      score: scoreEbitdaMargin(ebitdaMargin),
      weight: weights.find((w) => w.key === "ebitda")?.weight ?? 20,
      explanation: "",
      trend: "stable",
    },
    {
      name: "Data & Applications",
      key: "dataApps",
      score: scoreDataAppsGrowth(dataAppsGrowth),
      weight: weights.find((w) => w.key === "dataApps")?.weight ?? 15,
      explanation: "",
      trend: "improving",
    },
    {
      name: "Diagnostics & Ambry",
      key: "diagnostics",
      score: scoreDiagnosticsGrowth(diagGrowth),
      weight: weights.find((w) => w.key === "diagnostics")?.weight ?? 15,
      explanation: "",
      trend: "stable",
    },
    {
      name: "Cash Burn / Liquidity",
      key: "cashBurn",
      score: cashBurnTrendScore,
      weight: weights.find((w) => w.key === "cashBurn")?.weight ?? 10,
      explanation: "",
      trend: "improving",
    },
    {
      name: "Insider Selling",
      key: "insiderSelling",
      score: insiderScore,
      weight: weights.find((w) => w.key === "insiderSelling")?.weight ?? 10,
      explanation: "",
      trend: "worsening",
    },
    {
      name: "Price Action",
      key: "priceAction",
      score: priceScore,
      weight: weights.find((w) => w.key === "priceAction")?.weight ?? 5,
      explanation: "",
      trend: "worsening",
    },
    {
      name: "Catalyst Strength",
      key: "catalysts",
      score: catalystScore,
      weight: weights.find((w) => w.key === "catalysts")?.weight ?? 5,
      explanation: "",
      trend: "stable",
    },
  ];

  // Compute weighted overall score
  const overall = componentScores.reduce((sum, c) => {
    const weight = weights.find((w) => w.key === c.key)?.weight ?? c.weight;
    return sum + (c.score * weight) / 100;
  }, 0);

  const band = getScoreBand(overall);

  return {
    overall: Math.round(overall),
    band,
    bullInterpretation: getInterpretation(band, "bull"),
    baseInterpretation: getInterpretation(band, "base"),
    bearInterpretation: getInterpretation(band, "bear"),
    components: componentScores,
    lastUpdated: new Date().toISOString(),
  };
}

// ---------- Insider Pressure Score Calculator ----------

export function calculateInsiderPressureScore(
  sales: Array<{
    valueSold: number;
    isFounderOrCEO: boolean;
    planType: string;
    sharesSold: number;
  }>,
  priorPeriodSales?: number
): InsiderPressureScore {
  const totalValue = sales.reduce((s, sale) => s + sale.valueSold, 0);
  const totalShares = sales.reduce((s, sale) => s + sale.sharesSold, 0);
  const transactionCount = sales.length;

  // Find dominant insider (largest sale)
  const largest = sales.reduce(
    (max, sale) => (sale.valueSold > max.valueSold ? sale : max),
    { valueSold: 0, insiderName: "", isFounderOrCEO: false, planType: "Unknown", sharesSold: 0 } as typeof sales[number]
  );

  // Founder/CEO factor
  const hasFounderSale = sales.some((s) => s.isFounderOrCEO);

  // Pre-planned vs open market
  const prePlannedCount = sales.filter((s) => s.planType !== "Open Market").length;
  const prePlannedRatio = prePlannedCount / Math.max(transactionCount, 1);

  // Acceleration check
  const accelerating =
    priorPeriodSales !== undefined && totalValue > priorPeriodSales * 1.2;

  // Base score from raw metrics
  let score = 0;

  // Scale total value to 0-60 range (log scale)
  // $0 = 0, $5M = 15, $20M = 40, $50M+ = 60
  const valueScore = Math.min(60, (Math.log10(totalValue + 1) - 4) * 25);
  score += valueScore;

  // Founder/CEO adds 0-20 points
  if (hasFounderSale) score += 20;

  // Open market (not pre-planned) adds 0-15 points
  if (prePlannedRatio < 0.5) score += 15;

  // Acceleration adds 0-5 points
  if (accelerating) score += 5;

  score = Math.min(100, Math.round(score));

  const summaryParts: string[] = [];
  if (hasFounderSale) summaryParts.push("founder/CEO-linked sale");
  if (prePlannedRatio > 0.8) summaryParts.push("all pre-planned");
  else if (prePlannedRatio > 0.5) summaryParts.push("mostly pre-planned");
  else summaryParts.push("open market activity");
  if (accelerating) summaryParts.push("acceleration vs prior period");

  return {
    score,
    totalSharesSold90d: totalShares,
    totalValueSold90d: totalValue,
    transactionCount,
    dominantInsider: largest.isFounderOrCEO ? "Founder/CEO entity" : undefined,
    summary: `${totalValue >= 25_000_000 ? "High" : totalValue >= 10_000_000 ? "Elevated" : "Moderate"} concern: $${(totalValue / 1_000_000).toFixed(1)}M in insider sales (${transactionCount} transactions). ${summaryParts.join(", ")}.`,
  };
}

// ---------- Interpretation text by band ----------

function getInterpretation(band: ScoreBand, scenario: "bull" | "base" | "bear"): string {
  const interpretations: Record<ScoreBand, { bull: string; base: string; bear: string }> = {
    "Strong setup": {
      bull: "All key metrics are firing. The bull case is confirmed — Data & Apps accelerating, margins expanding, insider buying present. This is a high-conviction setup.",
      base: "Strong setup but near-term events (earnings, Investor Day) will confirm or amplify. Any slippage could quickly revert to constructive.",
      bear: "Even with strong fundamentals, a macro rotation against growth stocks or a guidance miss could reverse this score. Don't over-leverage.",
    },
    "Constructive": {
      bull: "The thesis is intact. Data & Apps momentum is the key driver. A beat-and-raise at Q1 earnings could push this to Strong Setup quickly.",
      base: "No major red flags. Market is waiting for confirmation. Q1 earnings and Investor Day are the next major catalysts to push this higher.",
      bear: "Insider selling and price action weakness are yellow flags. These could become red flags if fundamentals deteriorate.",
    },
    Neutral: {
      bull: "Mixed signals but the bull case hasn't been invalidated. Data & Apps growth above 35% YoY would be a meaningful re-rate catalyst.",
      base: "Neutral is the default until Q1 earnings results come in. The score could go either way depending on the next data points.",
      bear: "Key risks are materializing: insider selling is elevated, organic growth is mediocre, and Data & Apps hasn't yet reached critical mass.",
    },
    Caution: {
      bull: "The bull case is on hold. Significant improvement needed in organic growth, insider selling normalization, and Data & Apps acceleration to reclaim this setup.",
      base: "Multiple concerns are coalescing. This is a binary event situation — Q1 earnings and Investor Day outcomes will determine whether to increase or decrease exposure.",
      bear: "The risk/reward has deteriorated. Tempus needs to show: (1) Data & Apps >40% growth, (2) no guidance cut, (3) insider selling normalization, (4) margin stability.",
    },
    "High risk": {
      bull: "The thesis is breaking down. The bull case requires a complete reversal of the current trend — insider selling normalization, growth reacceleration, and margin expansion simultaneously.",
      base: "High risk environment. Only consider exposure if you have high conviction in a specific near-term catalyst (e.g., large partnership announcement).",
      bear: "Current data strongly suggests reducing exposure. The risk of a >20% drawdown from here is elevated given the combination of insider selling, valuation, and growth concerns.",
    },
  };
  return interpretations[band][scenario];
}
