// ============================================================
// Data Service Layer
// All external API calls go here with mock fallback
// ============================================================

import type {
  DashboardData,
  CompanyProfile,
  EarningsSetupScore,
  MetricRow,
  InsiderSale,
  InsiderPressureScore,
  Catalyst,
  RiskItem,
  EarningsEvent,
  ChecklistItem,
  ScenarioInputs,
  ScenarioOutput,
  EarningsCallNotes,
  ScoreHistoryPoint,
  ChartDataset,
} from "@/types";

import {
  companyProfile,
  scoringConfig,
  earningsSetupScore,
  financialMetrics,
  insiderSales,
  insiderPressure,
  catalysts,
  risks,
  earningsHistory,
  checklist,
  scenarioInputs,
  notes,
  scoreHistory,
  revenueChart,
  ebitdaChart,
  segmentChart,
  grossMarginChart,
  insiderSalesChart,
  scoreHistoryChart,
} from "@/data/mockData";

import { runScenarioEngine } from "@/lib/scenarioEngine";

// ---------- Real data fetchers (stubbed with mock) ----------

/**
 * Fetch stock data from external API.
 * Currently uses mock data. Replace with real API call when available.
 * Examples: Alpha Vantage, Yahoo Finance, Polygon.io, Finnhub
 */
async function fetchStockPrice(ticker: string): Promise<number> {
  // TODO: Replace with real API call
  // const response = await fetch(`https://api.example.com/quote/${ticker}`);
  // const data = await response.json();
  // return data.c;
  return companyProfile.currentPrice;
}

async function fetchCompanyProfile(): Promise<CompanyProfile> {
  // TODO: Replace with real API call (e.g., from FMP, Alpha Vantage)
  return { ...companyProfile };
}

async function fetchEarningsHistory(): Promise<EarningsEvent[]> {
  // TODO: Replace with real API call (e.g., from Alpha Vantage earnings calendar)
  return [...earningsHistory];
}

async function fetchInsiderSales(): Promise<InsiderSale[]> {
  // TODO: Replace with real API call (e.g., from Finviz, Whale Wisdom, SEC EDGAR)
  return [...insiderSales];
}

async function fetchShortInterest(ticker: string): Promise<number> {
  // TODO: Replace with real API call (e.g., from Finviz, Ortex)
  return 8.2;
}

async function fetchAnalystRevisions(ticker: string): Promise<{ up: number; down: number }> {
  // TODO: Replace with real API call
  return { up: 3, down: 2 };
}

// ---------- Data Service ----------

export interface DataServiceOptions {
  useMock?: boolean;
}

export async function loadDashboardData(
  _options: DataServiceOptions = {}
): Promise<DashboardData> {
  // If useMock is true (or API fails), return mock data
  // If useMock is false, try real APIs and fall back to mock

  // Currently always returns mock — easy to swap in real data later
  return {
    companyProfile: await fetchCompanyProfile(),
    scoringConfig,
    earningsSetupScore,
    financialMetrics,
    insiderSales,
    insiderPressure,
    catalysts,
    risks,
    earningsHistory: await fetchEarningsHistory(),
    checklist,
    scenarioInputs: { ...scenarioInputs },
    notes: { ...notes },
    scoreHistory: [...scoreHistory],
    revenueChart: { ...revenueChart },
    ebitdaChart: { ...ebitdaChart },
    segmentChart: { ...segmentChart },
    grossMarginChart: { ...grossMarginChart },
    insiderSalesChart: { ...insiderSalesChart },
    scoreHistoryChart: { ...scoreHistoryChart },
  };
}

export async function updateScenario(
  inputs: ScenarioInputs
): Promise<ScenarioOutput> {
  return runScenarioEngine(inputs);
}

// ---------- Scenario Engine Logic (imported from scenarioEngine.ts) ----------
export { runScenarioEngine } from "@/lib/scenarioEngine";
export { calculateEarningsSetupScore } from "@/lib/scoring";
export { calculateInsiderPressureScore } from "@/lib/scoring";
