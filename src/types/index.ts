// ============================================================
// Tempus AI Earnings Dashboard — TypeScript Types
// ============================================================

// ---------- Enums / Unions ----------

export type DashboardStatus = "Bullish" | "Neutral" | "Bearish" | "Watch closely";
export type ScoreBand = "Strong setup" | "Constructive" | "Neutral" | "Caution" | "High risk";
export type TrendDirection = "up" | "down" | "neutral" | "improving" | "stable" | "worsening";
export type ConfidenceLevel = "high" | "medium" | "low";
export type RiskLevel = "Low" | "Medium" | "High";
export type ImpactLevel = "Low" | "Medium" | "High";
export type CatalystDirection = "Bullish" | "Bearish" | "Mixed";
export type PlanType = "10b5-1" | "Rule 144" | "Open Market" | "Unknown";
export type RiskTrend = "improving" | "stable" | "worsening";
export type Severity = 1 | 2 | 3 | 4 | 5;
export type ChecklistStatus = "pending" | "seen" | "missed";
export type ScenarioResult = "Bull" | "Base" | "Bear";
export type EarningsType = "Q1" | "Q2" | "Q3" | "Q4" | "Investor Day";
export type ChecklistCategory = "must-have" | "bullish-surprise" | "red-flag";

// ---------- Core Profile ----------

export interface CompanyProfile {
  name: string;
  ticker: string;
  exchange: string;
  currentPrice: number;
  marketCap: string;
  sharesOutstanding: number;
  nextEarningsDate: string; // ISO date string
  investorDayDate: string;  // ISO date string
  currentStatus: DashboardStatus;
  lastUpdated: string;      // ISO datetime string
}

// ---------- Scoring ----------

export interface ScoreWeight {
  label: string;
  key: string;
  weight: number; // 0-100, sum = 100
}

export interface ScoreThreshold {
  bull: number; // score above this = bullish
  bear: number; // score below this = bearish
}

export interface ComponentScore {
  name: string;
  key: string;
  score: number;       // 0-100
  weight: number;       // percentage
  explanation: string;
  trend: RiskTrend;
  previousScore?: number;
}

export interface EarningsSetupScore {
  overall: number;     // 0-100 weighted sum
  band: ScoreBand;
  bullInterpretation: string;
  baseInterpretation: string;
  bearInterpretation: string;
  components: ComponentScore[];
  lastUpdated: string;
}

// ---------- Financial Metrics ----------

export interface MetricRow {
  id: string;
  category: string;           // e.g. "Revenue", "Profitability"
  name: string;
  whyItMatters: string;
  currentValue: string;
  bullishThreshold: string;
  bearishThreshold: string;
  trend: TrendDirection;
  confidence: ConfidenceLevel;
  notes: string;
}

// ---------- Insider Sales ----------

export interface InsiderSale {
  id: string;
  date: string;           // ISO date string
  insiderName: string;
  role: string;
  sharesSold: number;
  valueSold: number;      // USD
  priceRange: string;     // e.g. "$45.20 - $45.80"
  planType: PlanType;
  isFounderOrCEO: boolean;
  remainingOwnership?: string;
  riskLevel: RiskLevel;
  notes: string;
}

export interface InsiderPressureScore {
  score: number; // 0-100
  totalSharesSold90d: number;
  totalValueSold90d: number;
  transactionCount: number;
  dominantInsider?: string;
  summary: string;
}

// ---------- Catalysts ----------

export interface Catalyst {
  id: string;
  date: string;               // ISO date string
  type: string;               // Earnings | Investor Day | Partnership | Clinical | Conference | Product | Guidance
  description: string;
  impact: ImpactLevel;
  direction: CatalystDirection;
  notes: string;
  link?: string;
  isPast: boolean;            // computed: date < today
}

// ---------- Risks ----------

export interface RiskItem {
  id: string;
  category: string;
  name: string;
  severity: Severity;         // 1=low, 5=critical
  trend: RiskTrend;
  evidence: string;
  mitigants: string;
  whatWouldChangeMind: string;
}

// ---------- Earnings Events ----------

export interface EarningsEvent {
  id: string;
  date: string;               // ISO date string
  type: EarningsType;
  actualRevenue?: number;      // millions USD
  consensusRevenue?: number;
  actualEbitda?: number;
  consensusEbitda?: number;
  actualLoss?: number;
  guidance?: string;
  diagnosticsRevenue?: number;
  dataAppsRevenue?: number;
  grossMargin?: number;       // percentage
  updatedGuidance?: number;
  beatMissMeet?: "Beat" | "Meet" | "Miss";
  notes?: string;
}

// ---------- Scenario Engine ----------

export interface ScenarioInputs {
  actualRevenue: number;
  consensusRevenue: number;
  guidance: number;
  actualEbitda: number;
  consensusEbitda: number;
  actualLoss: number;
  diagnosticsRevenue: number;
  dataAppsRevenue: number;
  grossMargin: number;
  updatedGuidance?: number;
}

export interface ScenarioOutput {
  result: ScenarioResult;
  revenueBeatMissMeet: "Beat" | "Meet" | "Miss";
  ebitdaBeatMissMeet: "Beat" | "Meet" | "Miss";
  updatedScore: number;
  interpretation: string;
  keyHighlights: string[];
  keyConcerns: string[];
}

// ---------- Earnings Checklist ----------

export interface ChecklistItem {
  id: string;
  category: ChecklistCategory;
  description: string;
  impact: ImpactLevel;
  status: ChecklistStatus;
  notes?: string;
}

// ---------- Chart Data ----------

export interface TimeSeriesPoint {
  date: string;       // ISO date or "Q1 2024" label
  value: number;
  secondaryValue?: number | null; // e.g. margin % alongside revenue
  label?: string;
}

export interface ChartDataset {
  id: string;
  title: string;
  type: "line" | "bar" | "stacked-bar" | "area";
  data: TimeSeriesPoint[];
  primaryUnit?: string;
  secondaryUnit?: string;
  color?: string;
  secondaryColor?: string;
  showLegend?: boolean;
}

// ---------- Notes ----------

export interface EarningsCallNotes {
  managementCommentary: string;
  qaHighlights: string;
  bullishTakeaways: string;
  bearishTakeaways: string;
  keyQuotes: string;
  lastUpdated: string;
}

// ---------- Score History ----------

export interface ScoreHistoryPoint {
  date: string;
  score: number;
  band: ScoreBand;
  note?: string;
}

// ---------- Full Data Model (aggregated) ----------

export interface DashboardData {
  companyProfile: CompanyProfile;
  scoringConfig: ScoreWeight[];
  earningsSetupScore: EarningsSetupScore;
  financialMetrics: MetricRow[];
  insiderSales: InsiderSale[];
  insiderPressure: InsiderPressureScore;
  catalysts: Catalyst[];
  risks: RiskItem[];
  earningsHistory: EarningsEvent[];
  checklist: ChecklistItem[];
  scenarioInputs: ScenarioInputs;
  scenarioOutput?: ScenarioOutput;
  notes: EarningsCallNotes;
  scoreHistory: ScoreHistoryPoint[];
  // Chart datasets
  revenueChart: ChartDataset;
  ebitdaChart: ChartDataset;
  segmentChart: ChartDataset;
  grossMarginChart: ChartDataset;
  insiderSalesChart: ChartDataset;
  scoreHistoryChart: ChartDataset;
}
