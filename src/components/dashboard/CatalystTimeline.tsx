"use client";

import type { Catalyst } from "@/types";
import { formatDate, directionToColor, impactToColor } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface CatalystTimelineProps {
  catalysts: Catalyst[];
}

const TYPE_COLORS: Record<string, string> = {
  Earnings:      "bg-blue-900/40 border-blue-700/50 text-blue-300",
  "Investor Day": "bg-purple-900/40 border-purple-700/50 text-purple-300",
  Partnership:    "bg-green-900/40 border-green-700/50 text-green-300",
  Clinical:       "bg-cyan-900/40 border-cyan-700/50 text-cyan-300",
  Conference:     "bg-orange-900/40 border-orange-700/50 text-orange-300",
  Product:        "bg-yellow-900/40 border-yellow-700/50 text-yellow-300",
  Guidance:       "bg-indigo-900/40 border-indigo-700/50 text-indigo-300",
};

export function CatalystTimeline({ catalysts }: CatalystTimelineProps) {
  const sorted = [...catalysts].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  const pastCatalysts = sorted.filter((c) => c.isPast);
  const futureCatalysts = sorted.filter((c) => !c.isPast);
  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="card mb-6">
      <h2 className="section-title mb-4">Catalyst Timeline</h2>

      <div className="relative">
        {/* Today marker */}
        <div className="flex items-center gap-2 mb-4">
          <div className="h-px flex-1 bg-border" />
          <span className="text-xs font-semibold text-accent uppercase tracking-widest px-3 py-1 bg-indigo-900/20 border border-indigo-700/30 rounded-full">
            Today
          </span>
          <div className="h-px flex-1 bg-border" />
        </div>

        {/* Future catalysts */}
        <div className="space-y-3 mb-6">
          {futureCatalysts.map((cat) => (
            <CatalystRow key={cat.id} cat={cat} isPast={false} />
          ))}
        </div>

        {/* Past catalysts */}
        {pastCatalysts.length > 0 && (
          <div className="opacity-60">
            <div className="text-xs font-semibold text-text-secondary uppercase tracking-wide mb-3">
              Recent
            </div>
            <div className="space-y-3">
              {pastCatalysts.map((cat) => (
                <CatalystRow key={cat.id} cat={cat} isPast={true} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function CatalystRow({ cat, isPast }: { cat: Catalyst; isPast: boolean }) {
  const typeColor = TYPE_COLORS[cat.type] || "bg-zinc-800/40 border-zinc-700/40 text-zinc-300";

  return (
    <div className="flex gap-4">
      {/* Date */}
      <div className="w-20 flex-shrink-0 pt-1">
        <span className="text-xs font-mono text-text-secondary">
          {formatDate(cat.date, "MMM d")}
        </span>
        {cat.date.split("-")[0] && (
          <span className="text-[10px] text-text-secondary/60 block">
            {cat.date.split("-")[0]}
          </span>
        )}
      </div>

      {/* Connector dot */}
      <div className="flex flex-col items-center">
        <div
          className="w-2.5 h-2.5 rounded-full border-2 flex-shrink-0 mt-1.5"
          style={{
            borderColor: directionToColor(cat.direction),
            backgroundColor: cat.direction === "Bullish" ? "#22c55e20" : cat.direction === "Bearish" ? "#ef444420" : "#eab30820",
          }}
        />
        <div className="w-px flex-1 bg-border mt-1" />
      </div>

      {/* Content */}
      <div className="flex-1 pb-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`text-[10px] px-1.5 py-0.5 rounded border font-medium ${typeColor}`}>
              {cat.type}
            </span>
            <span
              className="text-[10px] px-1.5 py-0.5 rounded border"
              style={{
                color: impactToColor(cat.impact),
                borderColor: impactToColor(cat.impact) + "40",
                backgroundColor: impactToColor(cat.impact) + "10",
              }}
            >
              {cat.impact} impact
            </span>
          </div>
          <span
            className="text-xs font-semibold px-2 py-0.5 rounded-full flex-shrink-0"
            style={{
              color: directionToColor(cat.direction),
              backgroundColor: directionToColor(cat.direction) + "15",
              border: `1px solid ${directionToColor(cat.direction)}30`,
            }}
          >
            {cat.direction}
          </span>
        </div>
        <p className="text-sm text-text-primary mb-1">{cat.description}</p>
        {cat.notes && (
          <p className="text-xs text-text-secondary leading-relaxed">{cat.notes}</p>
        )}
        {cat.link && (
          <a
            href={cat.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-accent hover:underline mt-1 inline-block"
          >
            Link →
          </a>
        )}
      </div>
    </div>
  );
}
