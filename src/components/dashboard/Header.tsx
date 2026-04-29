"use client";

import { formatCurrency } from "@/lib/utils";
import { daysUntil, formatDate } from "@/lib/utils";
import type { CompanyProfile, EarningsSetupScore } from "@/types";

interface HeaderProps {
  profile: CompanyProfile;
  score: EarningsSetupScore;
}

export function Header({ profile, score }: HeaderProps) {
  const daysToEarnings = daysUntil(profile.nextEarningsDate);
  const daysToInvestorDay = daysUntil(profile.investorDayDate);

  return (
    <div className="card mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        {/* Left: Company identity */}
        <div className="flex items-center gap-4">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-xl font-semibold text-text-primary">
                {profile.name}
              </h1>
              <span className="mono text-sm text-accent font-medium">
                {profile.ticker}
              </span>
              <span className="text-xs text-text-secondary">
                {profile.exchange}
              </span>
            </div>
            <div className="flex items-center gap-4 text-sm text-text-secondary">
              <span>
                <span className="text-text-primary font-mono font-medium text-base">
                  ${profile.currentPrice.toFixed(2)}
                </span>{" "}
                today
              </span>
              <span>Market cap: {profile.marketCap}</span>
              <span>{profile.sharesOutstanding}M shares</span>
            </div>
          </div>
        </div>

        {/* Center: Key dates */}
        <div className="flex items-center gap-6">
          <div className="text-center">
            <div className="text-xs text-text-secondary uppercase tracking-wide mb-0.5">
              Next Earnings
            </div>
            <div className="text-sm font-medium text-text-primary">
              {formatDate(profile.nextEarningsDate)}
            </div>
            <div
              className={`text-xs font-mono mt-0.5 ${
                daysToEarnings <= 14
                  ? "text-bearish"
                  : daysToEarnings <= 30
                  ? "text-neutral"
                  : "text-text-secondary"
              }`}
            >
              {daysToEarnings > 0
                ? `${daysToEarnings}d`
                : daysToEarnings === 0
                ? "TODAY"
                : "Past"}
            </div>
          </div>

          <div className="h-8 w-px bg-border" />

          <div className="text-center">
            <div className="text-xs text-text-secondary uppercase tracking-wide mb-0.5">
              Investor Day
            </div>
            <div className="text-sm font-medium text-text-primary">
              {formatDate(profile.investorDayDate)}
            </div>
            <div className="text-xs text-text-secondary font-mono mt-0.5">
              {daysToInvestorDay > 0 ? `${daysToInvestorDay}d` : "Past"}
            </div>
          </div>
        </div>

        {/* Right: Status + Score */}
        <div className="flex items-center gap-4">
          {/* Status Badge */}
          <div
            className={`px-3 py-1.5 rounded-full border text-sm font-medium ${
              profile.currentStatus === "Bullish"
                ? "bg-green-900/40 border-green-700/50 text-green-300"
                : profile.currentStatus === "Bearish"
                ? "bg-red-900/40 border-red-700/50 text-red-300"
                : profile.currentStatus === "Watch closely"
                ? "bg-indigo-900/40 border-indigo-700/50 text-indigo-300"
                : "bg-yellow-900/40 border-yellow-700/50 text-yellow-300"
            }`}
          >
            {profile.currentStatus}
          </div>

          {/* Score */}
          <div className="text-center">
            <div className="text-xs text-text-secondary uppercase tracking-wide mb-0.5">
              Setup Score
            </div>
            <div
              className="text-2xl font-bold font-mono"
              style={{
                color:
                  score.overall >= 80
                    ? "#22c55e"
                    : score.overall >= 65
                    ? "#4ade80"
                    : score.overall >= 50
                    ? "#eab308"
                    : score.overall >= 35
                    ? "#f97316"
                    : "#ef4444",
              }}
            >
              {score.overall}
              <span className="text-sm text-text-secondary font-normal">/100</span>
            </div>
            <div
              className="text-xs mt-0.5"
              style={{
                color:
                  score.band === "Strong setup"
                    ? "#22c55e"
                    : score.band === "Constructive"
                    ? "#4ade80"
                    : score.band === "Neutral"
                    ? "#eab308"
                    : score.band === "Caution"
                    ? "#f97316"
                    : "#ef4444",
              }}
            >
              {score.band}
            </div>
          </div>

          {/* Last Updated */}
          <div className="text-xs text-text-secondary text-right">
            <div>Updated</div>
            <div className="mt-0.5">
              {formatDate(profile.lastUpdated, "MMM d, yyyy")}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
