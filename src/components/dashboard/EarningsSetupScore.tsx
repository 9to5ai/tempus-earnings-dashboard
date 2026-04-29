"use client";

import { useEffect, useState } from "react";
import type { EarningsSetupScore } from "@/types";
import { getScoreColor, getBandColor } from "@/lib/scoring";

interface EarningsSetupScoreProps {
  score: EarningsSetupScore;
}

// SVG score ring component
function ScoreRing({ score }: { score: number }) {
  const [animated, setAnimated] = useState(0);
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (animated / 100) * circumference;

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(score), 100);
    return () => clearTimeout(timer);
  }, [score]);

  return (
    <div className="relative w-36 h-36 flex-shrink-0">
      <svg
        width="144"
        height="144"
        viewBox="0 0 144 144"
        className="transform -rotate-90"
      >
        {/* Background ring */}
        <circle
          cx="72"
          cy="72"
          r={radius}
          fill="none"
          stroke="#1e1e2e"
          strokeWidth="10"
        />
        {/* Score ring */}
        <circle
          cx="72"
          cy="72"
          r={radius}
          fill="none"
          stroke={getScoreColor(score)}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.4, 0, 0.2, 1)" }}
        />
      </svg>
      {/* Center text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className="text-3xl font-bold font-mono"
          style={{ color: getScoreColor(score) }}
        >
          {animated}
        </span>
        <span className="text-xs text-text-secondary mt-0.5">/100</span>
      </div>
    </div>
  );
}

function ComponentScoreRow({
  name,
  score,
  weight,
  explanation,
  trend,
  previousScore,
}: {
  name: string;
  score: number;
  weight: number;
  explanation: string;
  trend: "improving" | "stable" | "worsening";
  previousScore?: number;
}) {
  const trendIcon =
    trend === "improving" ? "↑" : trend === "worsening" ? "↓" : "→";
  const trendColor =
    trend === "improving"
      ? "text-bullish"
      : trend === "worsening"
      ? "text-bearish"
      : "text-text-secondary";

  const delta = previousScore !== undefined ? score - previousScore : null;

  return (
    <div className="mb-3 last:mb-0">
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-text-primary">{name}</span>
          <span className={`text-xs ${trendColor} font-mono`}>
            {trendIcon}
          </span>
          {delta !== null && delta !== 0 && (
            <span
              className={`text-xs font-mono ${
                delta > 0 ? "text-bullish" : "text-bearish"
              }`}
            >
              {delta > 0 ? "+" : ""}
              {delta}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <span
            className="text-sm font-mono font-semibold"
            style={{ color: getScoreColor(score) }}
          >
            {score}
          </span>
          <span className="text-xs text-text-secondary">{weight}%</span>
        </div>
      </div>
      {/* Bar */}
      <div className="h-1.5 bg-surface-2 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{
            width: `${score}%`,
            backgroundColor: getScoreColor(score),
          }}
        />
      </div>
      {/* Explanation */}
      <p className="text-xs text-text-secondary mt-1 leading-relaxed">
        {explanation}
      </p>
    </div>
  );
}

export function EarningsSetupScoreComponent({ score }: EarningsSetupScoreProps) {
  return (
    <div className="card mb-6">
      <div className="flex items-start gap-6">
        {/* Score Ring */}
        <div className="flex flex-col items-center gap-2 flex-shrink-0">
          <ScoreRing score={score.overall} />
          <div
            className="text-sm font-semibold px-3 py-1 rounded-full border"
            style={{
              color: getBandColor(score.band),
              borderColor: getBandColor(score.band) + "40",
              backgroundColor: getBandColor(score.band) + "15",
            }}
          >
            {score.band}
          </div>
        </div>

        {/* Component Breakdown */}
        <div className="flex-1 min-w-0">
          <h2 className="section-title mb-4">Earnings Setup Score — Components</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1">
            {score.components.map((comp) => (
              <div
                key={comp.key}
                className="border-b border-border/50 pb-2 mb-2 last:border-0"
              >
                <ComponentScoreRow
                  name={comp.name}
                  score={comp.score}
                  weight={comp.weight}
                  explanation={comp.explanation}
                  trend={comp.trend}
                  previousScore={comp.previousScore}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interpretations */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-green-900/10 border border-green-800/20 rounded-lg p-4">
          <div className="text-xs font-semibold text-bullish uppercase tracking-wide mb-2">
            Bull Case
          </div>
          <p className="text-xs text-text-secondary leading-relaxed">
            {score.bullInterpretation}
          </p>
        </div>
        <div className="bg-yellow-900/10 border border-yellow-800/20 rounded-lg p-4">
          <div className="text-xs font-semibold text-neutral uppercase tracking-wide mb-2">
            Base Case
          </div>
          <p className="text-xs text-text-secondary leading-relaxed">
            {score.baseInterpretation}
          </p>
        </div>
        <div className="bg-red-900/10 border border-red-800/20 rounded-lg p-4">
          <div className="text-xs font-semibold text-bearish uppercase tracking-wide mb-2">
            Bear Case
          </div>
          <p className="text-xs text-text-secondary leading-relaxed">
            {score.bearInterpretation}
          </p>
        </div>
      </div>
    </div>
  );
}
