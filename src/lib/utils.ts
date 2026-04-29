// ============================================================
// Utility functions — formatters, helpers
// ============================================================

import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { format, differenceInDays, parseISO } from "date-fns";
import type { ScoreBand, TrendDirection, ConfidenceLevel, RiskLevel, ChecklistStatus } from "@/types";

// ---------- Tailwind class merger ----------

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

// ---------- Date helpers ----------

export function daysUntil(dateStr: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = parseISO(dateStr);
  return differenceInDays(target, today);
}

export function formatDate(dateStr: string, fmt = "MMM d, yyyy"): string {
  try {
    return format(parseISO(dateStr), fmt);
  } catch {
    return dateStr;
  }
}

export function formatDateShort(dateStr: string): string {
  return formatDate(dateStr, "MMM d");
}

// ---------- Number formatters ----------

export function formatCurrency(value: number, decimals = 0): string {
  if (value >= 1_000_000) {
    return `$${(value / 1_000_000).toFixed(decimals)}M`;
  }
  if (value >= 1_000) {
    return `$${(value / 1_000).toFixed(decimals)}K`;
  }
  return `$${value.toFixed(decimals)}`;
}

export function formatLargeCurrency(value: number): string {
  if (value >= 1_000_000_000) {
    return `$${(value / 1_000_000_000).toFixed(1)}B`;
  }
  if (value >= 1_000_000) {
    return `$${(value / 1_000_000).toFixed(1)}M`;
  }
  return `$${value.toFixed(0)}`;
}

export function formatPercent(value: number, decimals = 1): string {
  return `${value.toFixed(decimals)}%`;
}

export function formatShares(value: number): string {
  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(2)}M`;
  }
  if (value >= 1_000) {
    return `${(value / 1_000).toFixed(0)}K`;
  }
  return `${value}`;
}

// ---------- Color helpers ----------

export function scoreToColor(score: number): string {
  if (score >= 80) return "#22c55e";
  if (score >= 65) return "#4ade80";
  if (score >= 50) return "#eab308";
  if (score >= 35) return "#f97316";
  return "#ef4444";
}

export function bandToColor(band: ScoreBand): string {
  switch (band) {
    case "Strong setup": return "#22c55e";
    case "Constructive": return "#4ade80";
    case "Neutral":      return "#eab308";
    case "Caution":      return "#f97316";
    case "High risk":    return "#ef4444";
  }
}

export function trendToColor(trend: TrendDirection): string {
  switch (trend) {
    case "up":        return "#22c55e";
    case "down":     return "#ef4444";
    case "neutral":   return "#eab308";
    case "improving": return "#22c55e";
    case "stable":    return "#eab308";
    case "worsening": return "#ef4444";
    default:         return "#94a3b8";
  }
}

export function confidenceToColor(conf: ConfidenceLevel): string {
  switch (conf) {
    case "high":   return "#22c55e";
    case "medium": return "#eab308";
    case "low":    return "#ef4444";
  }
}

export function riskToColor(risk: RiskLevel): string {
  switch (risk) {
    case "Low":    return "#22c55e";
    case "Medium": return "#eab308";
    case "High":   return "#ef4444";
  }
}

export function checklistStatusToColor(status: ChecklistStatus): string {
  switch (status) {
    case "seen":    return "#22c55e";
    case "missed":  return "#ef4444";
    case "pending": return "#71717a";
  }
}

export function pressureScoreToColor(score: number): string {
  if (score <= 25) return "#22c55e";
  if (score <= 50) return "#eab308";
  if (score <= 65) return "#f97316";
  return "#ef4444";
}

export function pressureScoreToLabel(score: number): string {
  if (score <= 25) return "Low concern";
  if (score <= 50) return "Moderate";
  if (score <= 65) return "Elevated";
  return "High concern";
}

// ---------- Badge label helpers ----------

export function trendToArrow(trend: TrendDirection): string {
  switch (trend) {
    case "up":        return "↑";
    case "down":     return "↓";
    case "neutral":   return "→";
    case "improving": return "↗";
    case "stable":    return "→";
    case "worsening": return "↘";
    default:         return "—";
  }
}

export function trendToLabel(trend: TrendDirection): string {
  const labels: Record<TrendDirection, string> = {
    up: "Up",
    down: "Down",
    neutral: "Neutral",
    improving: "Improving",
    stable: "Stable",
    worsening: "Worsening",
  };
  return labels[trend] ?? trend;
}

export function formatTrendWithArrow(trend: TrendDirection): string {
  return `${trendToArrow(trend)} ${trendToLabel(trend)}`;
}

// ---------- Severity helpers ----------

export function severityToColor(severity: number): string {
  if (severity <= 2) return "#22c55e";
  if (severity === 3) return "#eab308";
  return "#ef4444";
}

export function impactToColor(impact: "Low" | "Medium" | "High"): string {
  switch (impact) {
    case "Low":    return "#22c55e";
    case "Medium": return "#eab308";
    case "High":   return "#ef4444";
  }
}

export function directionToColor(direction: "Bullish" | "Bearish" | "Mixed"): string {
  switch (direction) {
    case "Bullish": return "#22c55e";
    case "Bearish": return "#ef4444";
    case "Mixed":   return "#eab308";
  }
}

// ---------- Status badge helpers ----------

export function statusToColor(status: string): string {
  switch (status) {
    case "Bullish":       return "#22c55e";
    case "Neutral":       return "#eab308";
    case "Bearish":       return "#ef4444";
    case "Watch closely": return "#6366f1";
    default:              return "#71717a";
  }
}

export function statusToBg(status: string): string {
  switch (status) {
    case "Bullish":       return "bg-green-900/40 border-green-700/50 text-green-300";
    case "Neutral":       return "bg-yellow-900/40 border-yellow-700/50 text-yellow-300";
    case "Bearish":       return "bg-red-900/40 border-red-700/50 text-red-300";
    case "Watch closely": return "bg-indigo-900/40 border-indigo-700/50 text-indigo-300";
    default:              return "bg-zinc-800/40 border-zinc-700/50 text-zinc-300";
  }
}
