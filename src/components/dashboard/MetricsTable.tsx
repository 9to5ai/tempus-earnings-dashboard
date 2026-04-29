"use client";

import { useState } from "react";
import type { MetricRow } from "@/types";
import { cn, trendToArrow, trendToColor, confidenceToColor } from "@/lib/utils";

interface MetricsTableProps {
  metrics: MetricRow[];
}

const CATEGORIES = ["Revenue", "Profitability", "Segments", "Ambry / Acquisition", "Balance Sheet", "Market / Sentiment"];

export function MetricsTable({ metrics }: MetricsTableProps) {
  const [expandedCategory, setExpandedCategory] = useState<string | null>("Revenue");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");

  const grouped = CATEGORIES.reduce<
    Record<string, MetricRow[]>
  >((acc, cat) => {
    acc[cat] = metrics.filter((m) => m.category === cat);
    return acc;
  }, {});

  const handleStartEdit = (row: MetricRow) => {
    setEditingId(row.id);
    setEditValue(row.currentValue);
  };

  const handleSaveEdit = () => {
    // In a real app, save to localStorage or API
    setEditingId(null);
  };

  return (
    <div className="card mb-6">
      <h2 className="section-title mb-4">Key Metrics</h2>

      <div className="overflow-x-auto">
        {CATEGORIES.map((category) => {
          const rows = grouped[category];
          if (!rows || rows.length === 0) return null;
          const isOpen = expandedCategory === category;

          return (
            <div key={category} className="mb-4 last:mb-0">
              {/* Category header */}
              <button
                onClick={() => setExpandedCategory(isOpen ? null : category)}
                className="w-full flex items-center justify-between px-3 py-2 bg-surface-2 rounded-lg mb-1 hover:bg-surface-2/80 transition-colors"
              >
                <span className="text-sm font-semibold text-text-primary">
                  {category}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-text-secondary">
                    {rows.length} metrics
                  </span>
                  <span className="text-text-secondary text-xs">
                    {isOpen ? "▲" : "▼"}
                  </span>
                </div>
              </button>

              {/* Rows */}
              {isOpen && (
                <div className="border border-border/50 rounded-lg overflow-hidden mt-1">
                  <table>
                    <thead>
                      <tr className="bg-surface-2/50">
                        <th className="w-[18%]">Metric</th>
                        <th className="w-[22%]">Why It Matters</th>
                        <th className="w-[13%]">Current</th>
                        <th className="w-[12%]">Bullish</th>
                        <th className="w-[12%]">Bearish</th>
                        <th className="w-[7%]">Trend</th>
                        <th className="w-[7%]">Confidence</th>
                        <th className="w-[9%]">Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((row) => (
                        <tr key={row.id} className="group">
                          <td className="font-medium text-sm text-text-primary">
                            {row.name}
                          </td>
                          <td className="text-xs text-text-secondary">
                            {row.whyItMatters}
                          </td>
                          <td>
                            {editingId === row.id ? (
                              <input
                                autoFocus
                                value={editValue}
                                onChange={(e) => setEditValue(e.target.value)}
                                onBlur={handleSaveEdit}
                                onKeyDown={(e) => {
                                  if (e.key === "Enter") handleSaveEdit();
                                  if (e.key === "Escape") setEditingId(null);
                                }}
                                className="w-full bg-surface-2 border border-accent rounded px-2 py-1 text-sm font-mono text-text-primary outline-none"
                              />
                            ) : (
                              <div
                                onClick={() => handleStartEdit(row)}
                                className="cursor-pointer hover:bg-surface-2 rounded px-2 py-1 text-sm font-mono text-text-primary"
                                title="Click to edit"
                              >
                                {row.currentValue}
                              </div>
                            )}
                          </td>
                          <td className="text-xs font-mono text-bullish/80">
                            {row.bullishThreshold}
                          </td>
                          <td className="text-xs font-mono text-bearish/80">
                            {row.bearishThreshold}
                          </td>
                          <td className="text-center">
                            <span
                              className="text-sm font-mono"
                              style={{ color: trendToColor(row.trend) }}
                            >
                              {trendToArrow(row.trend)}
                            </span>
                          </td>
                          <td className="text-center">
                            <span
                              className="inline-block w-2 h-2 rounded-full"
                              style={{ backgroundColor: confidenceToColor(row.confidence) }}
                              title={row.confidence}
                            />
                          </td>
                          <td className="text-xs text-text-secondary max-w-[120px] truncate">
                            {row.notes}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
