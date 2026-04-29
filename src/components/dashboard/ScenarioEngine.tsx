"use client";

import { useState } from "react";
import type { ScenarioInputs, ScenarioOutput } from "@/types";
import { runScenarioEngine } from "@/lib/scenarioEngine";

interface ScenarioEngineProps {
  initialInputs: ScenarioInputs;
}

export function ScenarioEngine({ initialInputs }: ScenarioEngineProps) {
  const [inputs, setInputs] = useState<ScenarioInputs>(initialInputs);
  const [result, setResult] = useState<ScenarioOutput | null>(null);

  const handleRun = () => {
    const output = runScenarioEngine(inputs);
    setResult(output);
  };

  const handleReset = () => {
    setInputs(initialInputs);
    setResult(null);
  };

  const handleInputChange = (key: keyof ScenarioInputs, value: string) => {
    const num = parseFloat(value) || 0;
    setInputs((prev) => ({ ...prev, [key]: num }));
  };

  return (
    <div className="card mb-6">
      <h2 className="section-title mb-4">Scenario Engine</h2>
      <p className="text-xs text-text-secondary mb-4">
        Enter actual Q1 2026 results to generate a bull/base/bear analysis and updated setup score.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Form */}
        <div>
          <h3 className="text-xs font-semibold text-text-secondary uppercase tracking-wide mb-3">
            Actual Results
          </h3>
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-text-secondary block mb-1">
                  Revenue ($M)
                </label>
                <input
                  type="number"
                  value={inputs.actualRevenue || ""}
                  onChange={(e) => handleInputChange("actualRevenue", e.target.value)}
                  placeholder={`Consensus: ${inputs.consensusRevenue}`}
                  className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm font-mono text-text-primary outline-none focus:border-accent"
                />
                <span className="text-[10px] text-text-secondary mt-0.5">
                  Consensus: ${inputs.consensusRevenue}M
                </span>
              </div>
              <div>
                <label className="text-xs text-text-secondary block mb-1">
                  Consensus ($M)
                </label>
                <input
                  type="number"
                  value={inputs.consensusRevenue}
                  onChange={(e) => handleInputChange("consensusRevenue", e.target.value)}
                  className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm font-mono text-text-primary outline-none focus:border-accent"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-text-secondary block mb-1">
                  Adj. EBITDA ($M)
                </label>
                <input
                  type="number"
                  value={inputs.actualEbitda || ""}
                  onChange={(e) => handleInputChange("actualEbitda", e.target.value)}
                  placeholder={`Consensus: ${inputs.consensusEbitda}`}
                  className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm font-mono text-text-primary outline-none focus:border-accent"
                />
              </div>
              <div>
                <label className="text-xs text-text-secondary block mb-1">
                  Consensus EBITDA ($M)
                </label>
                <input
                  type="number"
                  value={inputs.consensusEbitda}
                  onChange={(e) => handleInputChange("consensusEbitda", e.target.value)}
                  className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm font-mono text-text-primary outline-none focus:border-accent"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-text-secondary block mb-1">
                  Diagnostics Rev ($M)
                </label>
                <input
                  type="number"
                  value={inputs.diagnosticsRevenue || ""}
                  onChange={(e) => handleInputChange("diagnosticsRevenue", e.target.value)}
                  placeholder="Actual"
                  className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm font-mono text-text-primary outline-none focus:border-accent"
                />
              </div>
              <div>
                <label className="text-xs text-text-secondary block mb-1">
                  Data & Apps Rev ($M)
                </label>
                <input
                  type="number"
                  value={inputs.dataAppsRevenue || ""}
                  onChange={(e) => handleInputChange("dataAppsRevenue", e.target.value)}
                  placeholder="Actual"
                  className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm font-mono text-text-primary outline-none focus:border-accent"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-text-secondary block mb-1">
                  Gross Margin (%)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={inputs.grossMargin || ""}
                  onChange={(e) => handleInputChange("grossMargin", e.target.value)}
                  placeholder="Actual %"
                  className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm font-mono text-text-primary outline-none focus:border-accent"
                />
              </div>
              <div>
                <label className="text-xs text-text-secondary block mb-1">
                  Net Loss ($M)
                </label>
                <input
                  type="number"
                  value={inputs.actualLoss || ""}
                  onChange={(e) => handleInputChange("actualLoss", e.target.value)}
                  placeholder="Actual (negative)"
                  className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm font-mono text-text-primary outline-none focus:border-accent"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-text-secondary block mb-1">
                FY2026 Updated Guidance ($M)
              </label>
              <input
                type="number"
                value={inputs.updatedGuidance || ""}
                onChange={(e) => handleInputChange("updatedGuidance", e.target.value)}
                placeholder={`Current: $${inputs.guidance}M — leave blank if unchanged`}
                className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm font-mono text-text-primary outline-none focus:border-accent"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={handleRun}
                className="flex-1 bg-accent hover:bg-accent/80 text-white font-medium py-2 rounded-lg transition-colors text-sm"
              >
                Run Scenario →
              </button>
              <button
                onClick={handleReset}
                className="px-4 py-2 bg-surface-2 hover:bg-surface-2/80 border border-border rounded-lg transition-colors text-sm text-text-secondary"
              >
                Reset
              </button>
            </div>
          </div>
        </div>

        {/* Output */}
        <div>
          {result ? (
            <div className="space-y-4">
              {/* Result Badge */}
              <div className="flex items-center gap-3">
                <div
                  className="text-3xl font-bold font-mono"
                  style={{
                    color:
                      result.result === "Bull"
                        ? "#22c55e"
                        : result.result === "Bear"
                        ? "#ef4444"
                        : "#eab308",
                  }}
                >
                  {result.result} Case
                </div>
                <div className="flex-1 h-px bg-border" />
                <div className="text-center">
                  <div className="text-xs text-text-secondary">Updated Score</div>
                  <div
                    className="text-xl font-bold font-mono"
                    style={{
                      color:
                        result.updatedScore >= 70
                          ? "#22c55e"
                          : result.updatedScore >= 55
                          ? "#eab308"
                          : "#ef4444",
                    }}
                  >
                    {result.updatedScore}
                  </div>
                </div>
              </div>

              {/* Beat/Miss badges */}
              <div className="flex gap-2">
                <span
                  className={`px-3 py-1.5 rounded-full border text-xs font-semibold ${
                    result.revenueBeatMissMeet === "Beat"
                      ? "bg-green-900/30 border-green-700/40 text-green-300"
                      : result.revenueBeatMissMeet === "Miss"
                      ? "bg-red-900/30 border-red-700/40 text-red-300"
                      : "bg-yellow-900/30 border-yellow-700/40 text-yellow-300"
                  }`}
                >
                  Revenue: {result.revenueBeatMissMeet}
                </span>
                <span
                  className={`px-3 py-1.5 rounded-full border text-xs font-semibold ${
                    result.ebitdaBeatMissMeet === "Beat"
                      ? "bg-green-900/30 border-green-700/40 text-green-300"
                      : result.ebitdaBeatMissMeet === "Miss"
                      ? "bg-red-900/30 border-red-700/40 text-red-300"
                      : "bg-yellow-900/30 border-yellow-700/40 text-yellow-300"
                  }`}
                >
                  EBITDA: {result.ebitdaBeatMissMeet}
                </span>
              </div>

              {/* Interpretation */}
              <p className="text-sm text-text-secondary leading-relaxed">
                {result.interpretation}
              </p>

              {/* Highlights */}
              {result.keyHighlights.length > 0 && (
                <div>
                  <div className="text-xs font-semibold text-bullish uppercase tracking-wide mb-2">
                    Key Positives
                  </div>
                  <ul className="space-y-1">
                    {result.keyHighlights.map((h, i) => (
                      <li key={i} className="text-xs text-text-secondary flex gap-2">
                        <span className="text-bullish flex-shrink-0">✓</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Concerns */}
              {result.keyConcerns.length > 0 && (
                <div>
                  <div className="text-xs font-semibold text-bearish uppercase tracking-wide mb-2">
                    Key Concerns
                  </div>
                  <ul className="space-y-1">
                    {result.keyConcerns.map((c, i) => (
                      <li key={i} className="text-xs text-text-secondary flex gap-2">
                        <span className="text-bearish flex-shrink-0">✗</span>
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-text-secondary/50 text-sm">
              Enter actual results and click &quot;Run Scenario&quot; to see analysis
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
