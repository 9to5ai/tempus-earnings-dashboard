"use client";

import { useState } from "react";
import type { RiskItem } from "@/types";
import { cn, severityToColor, directionToColor } from "@/lib/utils";

interface RedFlagRadarProps {
  risks: RiskItem[];
}

// Spider/Radar chart rendered with SVG
function RadarChart({ risks }: { risks: RiskItem[] }) {
  const size = 280;
  const center = size / 2;
  const radius = size * 0.38;
  const n = risks.length;
  const angleStep = (2 * Math.PI) / n;

  const getPoint = (i: number, r: number) => {
    const angle = i * angleStep - Math.PI / 2;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  };

  // Pentagon rings at 20%, 40%, 60%, 80%, 100% of radius
  const rings = [0.2, 0.4, 0.6, 0.8, 1.0];

  // Convert severity to radius
  const getSeverityPoint = (i: number, severity: number) => {
    const r = (severity / 5) * radius;
    return getPoint(i, r);
  };

  // Build polygon points for current severity shape
  const severityPolygon = risks
    .map((r, i) => {
      const p = getSeverityPoint(i, r.severity);
      return `${p.x},${p.y}`;
    })
    .join(" ");

  // Build polygon points for ring at 'ring' fraction of max radius
  const ringPolygon = (ringFrac: number) =>
    rings.map((_, i) => {
      const p = getPoint(i, ringFrac * radius);
      return `${p.x},${p.y}`;
    }).join(" ");

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className="mx-auto"
      style={{ overflow: "visible" }}
    >
      {/* Rings */}
      {rings.map((ring, i) => (
        <polygon
          key={i}
          points={ringPolygon(ring)}
          fill="none"
          stroke="#1e1e2e"
          strokeWidth="1"
        />
      ))}

      {/* Axis lines */}
      {risks.map((_, i) => {
        const outer = getPoint(i, radius);
        return (
          <line
            key={i}
            x1={center}
            y1={center}
            x2={outer.x}
            y2={outer.y}
            stroke="#1e1e2e"
            strokeWidth="1"
          />
        );
      })}

      {/* Severity polygon */}
      <polygon
        points={severityPolygon}
        fill="#ef444415"
        stroke="#ef4444"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Severity dots */}
      {risks.map((risk, i) => {
        const p = getSeverityPoint(i, risk.severity);
        return (
          <g key={i}>
            <circle
              cx={p.x}
              cy={p.y}
              r="4"
              fill={severityToColor(risk.severity)}
              stroke="#0a0a0f"
              strokeWidth="1.5"
            />
          </g>
        );
      })}

      {/* Labels */}
      {risks.map((risk, i) => {
        const outer = getPoint(i, radius + 24);
        const label = risk.name.split(" ").slice(0, 2).join(" ");
        const trend =
          risk.trend === "worsening" ? " ↗" :
          risk.trend === "improving" ? " ↘" : "";

        return (
          <text
            key={i}
            x={outer.x}
            y={outer.y}
            textAnchor="middle"
            dominantBaseline="middle"
            className="text-[8px] fill-text-secondary font-medium"
            style={{ fontSize: "8px" }}
          >
            {label}{trend}
          </text>
        );
      })}
    </svg>
  );
}

export function RedFlagRadar({ risks }: RedFlagRadarProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="card mb-6">
      <h2 className="section-title mb-2">Red Flag Radar</h2>
      <p className="text-xs text-text-secondary mb-4">
        Severity 1–2: Low (green) · 3: Medium (yellow) · 4–5: High (red)
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Radar Chart */}
        <div className="flex flex-col items-center">
          <RadarChart risks={risks} />

          {/* Legend */}
          <div className="flex items-center gap-4 mt-4 text-xs text-text-secondary">
            <div className="flex items-center gap-1">
              <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
              Low (1–2)
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
              Medium (3)
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
              High (4–5)
            </div>
          </div>
        </div>

        {/* Risk Cards */}
        <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
          {risks.map((risk) => {
            const isOpen = expandedId === risk.id;
            const severityColor = severityToColor(risk.severity);

            return (
              <div
                key={risk.id}
                className={cn(
                  "border rounded-lg transition-all cursor-pointer",
                  isOpen
                    ? "bg-surface-2 border-text-secondary/20"
                    : "bg-surface border-border hover:border-text-secondary/30"
                )}
                onClick={() => setExpandedId(isOpen ? null : risk.id)}
              >
                <div className="flex items-center justify-between px-3 py-2">
                  <div className="flex items-center gap-2">
                    {/* Severity indicator */}
                    <div
                      className="w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold"
                      style={{
                        backgroundColor: severityColor + "20",
                        color: severityColor,
                        border: `1px solid ${severityColor}40`,
                      }}
                    >
                      {risk.severity}
                    </div>
                    <span className="text-sm font-medium text-text-primary">
                      {risk.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {/* Trend */}
                    <span
                      className="text-xs"
                      style={{
                        color:
                          risk.trend === "improving"
                            ? "#22c55e"
                            : risk.trend === "worsening"
                            ? "#ef4444"
                            : "#71717a",
                      }}
                    >
                      {risk.trend === "improving"
                        ? "↓ Improving"
                        : risk.trend === "worsening"
                        ? "↑ Worsening"
                        : "→ Stable"}
                    </span>
                    <span className="text-text-secondary text-xs">
                      {isOpen ? "▲" : "▼"}
                    </span>
                  </div>
                </div>

                {/* Expanded detail */}
                {isOpen && (
                  <div className="px-3 pb-3 pt-1 border-t border-border/50 space-y-2">
                    <div>
                      <div className="text-[10px] uppercase tracking-wide text-text-secondary font-semibold mb-0.5">
                        Evidence
                      </div>
                      <p className="text-xs text-text-secondary leading-relaxed">
                        {risk.evidence}
                      </p>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-wide text-text-secondary font-semibold mb-0.5">
                        Mitigants
                      </div>
                      <p className="text-xs text-text-secondary leading-relaxed">
                        {risk.mitigants}
                      </p>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-wide text-bullish font-semibold mb-0.5">
                        What Would Change My Mind
                      </div>
                      <p className="text-xs text-text-secondary leading-relaxed">
                        {risk.whatWouldChangeMind}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
