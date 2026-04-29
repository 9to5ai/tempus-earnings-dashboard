"use client";

import type { InsiderSale, InsiderPressureScore } from "@/types";
import { formatCurrency, formatDate, formatShares, pressureScoreToColor, pressureScoreToLabel } from "@/lib/utils";

interface InsiderSalesMonitorProps {
  sales: InsiderSale[];
  pressure: InsiderPressureScore;
}

export function InsiderSalesMonitor({ sales, pressure }: InsiderSalesMonitorProps) {
  const riskColor = (risk: string) =>
    risk === "High" ? "text-bearish" : risk === "Medium" ? "text-neutral" : "text-bullish";

  return (
    <div className="card mb-6">
      {/* Pressure Score Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="section-title mb-0">Insider Sales Monitor</h2>
        <div className="flex items-center gap-4">
          {/* Summary stats */}
          <div className="flex items-center gap-4 text-xs text-text-secondary">
            <span>
              <span className="font-mono text-text-primary">{sales.length}</span>{" "}
              transactions
            </span>
            <span>
              <span className="font-mono text-text-primary">
                {formatCurrency(pressure.totalValueSold90d, 0)}
              </span>{" "}
              total (90d)
            </span>
            <span>
              <span className="font-mono text-text-primary">
                {formatShares(pressure.totalSharesSold90d)}
              </span>{" "}
              shares
            </span>
          </div>
          {/* Pressure Score */}
          <div
            className="px-4 py-2 rounded-xl border text-center"
            style={{
              borderColor: pressureScoreToColor(pressure.score) + "60",
              backgroundColor: pressureScoreToColor(pressure.score) + "15",
            }}
          >
            <div
              className="text-2xl font-bold font-mono"
              style={{ color: pressureScoreToColor(pressure.score) }}
            >
              {pressure.score}
            </div>
            <div
              className="text-xs font-medium mt-0.5"
              style={{ color: pressureScoreToColor(pressure.score) }}
            >
              {pressureScoreToLabel(pressure.score)}
            </div>
          </div>
        </div>
      </div>

      {/* Summary text */}
      <p className="text-xs text-text-secondary mb-4 p-3 bg-surface-2 rounded-lg">
        {pressure.summary}
      </p>

      {/* Sales Table */}
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Insider</th>
              <th>Role</th>
              <th>Shares</th>
              <th>Value</th>
              <th>Price Range</th>
              <th>Plan</th>
              <th>Risk</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {sales.map((sale) => (
              <tr key={sale.id}>
                <td className="text-sm font-mono text-text-secondary whitespace-nowrap">
                  {formatDate(sale.date, "MMM d, yyyy")}
                </td>
                <td className="text-sm font-medium text-text-primary">
                  {sale.insiderName}
                </td>
                <td className="text-xs text-text-secondary">
                  {sale.role}
                  {sale.isFounderOrCEO && (
                    <span className="ml-1 text-accent text-[10px]">★</span>
                  )}
                </td>
                <td className="text-sm font-mono text-text-primary">
                  {formatShares(sale.sharesSold)}
                </td>
                <td className="text-sm font-mono text-bearish/80">
                  {formatCurrency(sale.valueSold, 0)}
                </td>
                <td className="text-xs font-mono text-text-secondary">
                  {sale.priceRange}
                </td>
                <td>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full border ${
                      sale.planType === "10b5-1"
                        ? "bg-blue-900/30 border-blue-700/40 text-blue-300"
                        : sale.planType === "Rule 144"
                        ? "bg-purple-900/30 border-purple-700/40 text-purple-300"
                        : "bg-zinc-800/40 border-zinc-700/40 text-zinc-300"
                    }`}
                  >
                    {sale.planType}
                  </span>
                </td>
                <td>
                  <span className={`text-xs font-semibold ${riskColor(sale.riskLevel)}`}>
                    {sale.riskLevel}
                  </span>
                </td>
                <td className="text-xs text-text-secondary max-w-[180px]">
                  {sale.notes}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
