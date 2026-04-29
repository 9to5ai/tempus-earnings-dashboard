"use client";

import { useState, useEffect } from "react";
import { loadDashboardData } from "@/lib/dataService";
import type { DashboardData } from "@/types";

import { Header } from "@/components/dashboard/Header";
import { EarningsSetupScoreComponent } from "@/components/dashboard/EarningsSetupScore";
import { MetricsTable } from "@/components/dashboard/MetricsTable";
import { InsiderSalesMonitor } from "@/components/dashboard/InsiderSalesMonitor";
import { EarningsChecklist } from "@/components/dashboard/EarningsChecklist";
import { ScenarioEngine } from "@/components/dashboard/ScenarioEngine";
import { CatalystTimeline } from "@/components/dashboard/CatalystTimeline";
import { RedFlagRadar } from "@/components/dashboard/RedFlagRadar";
import { ChartsGrid } from "@/components/dashboard/ChartsGrid";
import { NotesEditor } from "@/components/dashboard/NotesEditor";

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData()
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="text-3xl font-bold font-mono text-accent mb-2">TEM</div>
          <div className="text-sm text-text-secondary">Loading Tempus AI Dashboard...</div>
          <div className="mt-4 w-48 h-1 bg-surface-2 rounded-full overflow-hidden mx-auto">
            <div className="h-full bg-accent rounded-full animate-pulse" style={{ width: "60%" }} />
          </div>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center text-bearish">
          Failed to load dashboard data. Please refresh.
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Sticky container */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-6">
        {/* Header */}
        <Header profile={data.companyProfile} score={data.earningsSetupScore} />

        {/* Earnings Setup Score */}
        <EarningsSetupScoreComponent score={data.earningsSetupScore} />

        {/* Key Metrics Table */}
        <MetricsTable metrics={data.financialMetrics} />

        {/* Two-column: Insider Sales + Checklist */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-6">
          <div className="lg:col-span-2">
            <InsiderSalesMonitor
              sales={data.insiderSales}
              pressure={data.insiderPressure}
            />
          </div>
          <div className="lg:col-span-3">
            <EarningsChecklist items={data.checklist} />
          </div>
        </div>

        {/* Scenario Engine */}
        <ScenarioEngine initialInputs={data.scenarioInputs} />

        {/* Charts */}
        <ChartsGrid
          revenueChart={data.revenueChart}
          ebitdaChart={data.ebitdaChart}
          segmentChart={data.segmentChart}
          grossMarginChart={data.grossMarginChart}
          insiderSalesChart={data.insiderSalesChart}
          scoreHistoryChart={data.scoreHistoryChart}
        />

        {/* Two-column: Catalyst Timeline + Red Flag Radar */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <CatalystTimeline catalysts={data.catalysts} />
          <RedFlagRadar risks={data.risks} />
        </div>

        {/* Notes */}
        <NotesEditor initialNotes={data.notes} />

        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-border text-center text-xs text-text-secondary">
          <p>
            Tempus AI (TEM) Earnings Dashboard — For informational purposes only.
            Data may be delayed or inaccurate. Not financial advice.
          </p>
          <p className="mt-1">
            Update data in{" "}
            <code className="text-accent">src/data/mockData.ts</code>
            {" "}· Rebuild with{" "}
            <code className="text-accent">npm run build</code>
          </p>
        </div>
      </div>
    </main>
  );
}
