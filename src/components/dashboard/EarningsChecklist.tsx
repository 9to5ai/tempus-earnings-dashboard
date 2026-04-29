"use client";

import { useState } from "react";
import type { ChecklistItem } from "@/types";
import { cn, checklistStatusToColor, impactToColor } from "@/lib/utils";

interface EarningsChecklistProps {
  items: ChecklistItem[];
}

const CATEGORY_LABELS: Record<string, { label: string; color: string }> = {
  "must-have": { label: "Must-Have", color: "text-blue-300" },
  "bullish-surprise": { label: "Bullish Surprises", color: "text-bullish" },
  "red-flag": { label: "Red Flags", color: "text-bearish" },
};

const CATEGORY_ORDER = ["must-have", "bullish-surprise", "red-flag"];

export function EarningsChecklist({ items }: EarningsChecklistProps) {
  const [checklist, setChecklist] = useState(items);

  const toggleItem = (id: string) => {
    setChecklist((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status:
                item.status === "pending"
                  ? "seen"
                  : item.status === "seen"
                  ? "missed"
                  : "pending",
            }
          : item
      )
    );
  };

  const grouped = CATEGORY_ORDER.reduce<Record<string, ChecklistItem[]>>(
    (acc, cat) => {
      acc[cat] = checklist.filter((i) => i.category === cat);
      return acc;
    },
    {}
  );

  const categoryStats = (cat: string) => {
    const catItems = grouped[cat] || [];
    const seen = catItems.filter((i) => i.status === "seen").length;
    const total = catItems.length;
    return { seen, total };
  };

  return (
    <div className="card mb-6">
      <h2 className="section-title mb-4">Earnings Call Checklist</h2>
      <p className="text-xs text-text-secondary mb-4">
        Click items to cycle: <span className="text-text-secondary/60">Pending</span> →{" "}
        <span className="text-bullish">Seen</span> →{" "}
        <span className="text-bearish">Missed</span>
      </p>

      <div className="space-y-5">
        {CATEGORY_ORDER.map((cat) => {
          const catItems = grouped[cat];
          if (!catItems || catItems.length === 0) return null;
          const { label, color } = CATEGORY_LABELS[cat];
          const { seen, total } = categoryStats(cat);

          return (
            <div key={cat}>
              <div className="flex items-center gap-2 mb-2">
                <span className={`text-sm font-semibold ${color}`}>
                  {label}
                </span>
                <span className="text-xs text-text-secondary font-mono">
                  {seen}/{total}
                </span>
              </div>
              <div className="space-y-1">
                {catItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => toggleItem(item.id)}
                    className={cn(
                      "w-full text-left flex items-start gap-3 px-3 py-2 rounded-lg border transition-all",
                      item.status === "seen"
                        ? "bg-green-950/20 border-green-800/30"
                        : item.status === "missed"
                        ? "bg-red-950/20 border-red-800/30"
                        : "bg-surface-2 border-border hover:border-text-secondary/30"
                    )}
                  >
                    {/* Checkbox */}
                    <div
                      className={cn(
                        "mt-0.5 w-3.5 h-3.5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-colors",
                        item.status === "seen"
                          ? "bg-bullish border-bullish"
                          : item.status === "missed"
                          ? "bg-bearish border-bearish"
                          : "border-text-secondary/40"
                      )}
                    >
                      {item.status === "seen" && (
                        <span className="text-[8px] text-black font-bold">✓</span>
                      )}
                      {item.status === "missed" && (
                        <span className="text-[8px] text-white font-bold">✗</span>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <span
                        className={cn(
                          "text-sm",
                          item.status === "seen"
                            ? "text-text-secondary line-through"
                            : item.status === "missed"
                            ? "text-text-secondary/70"
                            : "text-text-primary"
                        )}
                      >
                        {item.description}
                      </span>
                    </div>

                    {/* Impact badge */}
                    <span
                      className="text-xs px-1.5 py-0.5 rounded border flex-shrink-0 mt-0.5"
                      style={{
                        color: impactToColor(item.impact),
                        borderColor: impactToColor(item.impact) + "40",
                        backgroundColor: impactToColor(item.impact) + "10",
                      }}
                    >
                      {item.impact}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
