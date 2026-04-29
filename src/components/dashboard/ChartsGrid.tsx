"use client";

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
  ComposedChart,
  Area,
  AreaChart,
} from "recharts";
import type { ChartDataset } from "@/types";

interface ChartsGridProps {
  revenueChart: ChartDataset;
  ebitdaChart: ChartDataset;
  segmentChart: ChartDataset;
  grossMarginChart: ChartDataset;
  insiderSalesChart: ChartDataset;
  scoreHistoryChart: ChartDataset;
}

const CHART_COLORS = {
  primary: "#6366f1",
  secondary: "#a78bfa",
  bullish: "#22c55e",
  neutral: "#eab308",
  bearish: "#ef4444",
  grid: "#1e1e2e",
  text: "#71717a",
};

// Custom tooltip style
const tooltipStyle = {
  backgroundColor: "#13131a",
  border: "1px solid #1e1e2e",
  borderRadius: "8px",
  color: "#e4e4e7",
  fontSize: "12px",
};

function RevenueChart({ data }: { data: ChartDataset }) {
  return (
    <div className="card">
      <h3 className="text-sm font-semibold text-text-primary mb-3">{data.title}</h3>
      <ResponsiveContainer width="100%" height={200}>
        <ComposedChart data={data.data}>
          <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} />
          <XAxis
            dataKey="date"
            tick={{ fill: CHART_COLORS.text, fontSize: 10 }}
            tickLine={false}
            axisLine={{ stroke: CHART_COLORS.grid }}
          />
          <YAxis
            tick={{ fill: CHART_COLORS.text, fontSize: 10 }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => `$${v}`}
          />
          <Tooltip
            contentStyle={tooltipStyle}
            labelStyle={{ color: "#e4e4e7" }}
          />
          <ReferenceLine
            y={data.data[data.data.length - 1]?.value}
            stroke={CHART_COLORS.primary}
            strokeDasharray="3 3"
            label={{
              value: "E",
              fill: CHART_COLORS.primary,
              fontSize: 10,
              position: "right",
            }}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke={CHART_COLORS.primary}
            strokeWidth={2}
            dot={{ fill: CHART_COLORS.primary, r: 3 }}
            activeDot={{ r: 5 }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

function EBITDAChart({ data }: { data: ChartDataset }) {
  return (
    <div className="card">
      <h3 className="text-sm font-semibold text-text-primary mb-3">{data.title}</h3>
      <ResponsiveContainer width="100%" height={200}>
        <ComposedChart data={data.data}>
          <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} />
          <XAxis
            dataKey="date"
            tick={{ fill: CHART_COLORS.text, fontSize: 10 }}
            tickLine={false}
            axisLine={{ stroke: CHART_COLORS.grid }}
          />
          <YAxis
            yAxisId="left"
            tick={{ fill: CHART_COLORS.text, fontSize: 10 }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => `$${v}M`}
          />
          <YAxis
            yAxisId="right"
            orientation="right"
            tick={{ fill: CHART_COLORS.text, fontSize: 10 }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => `${v}%`}
          />
          <Tooltip
            contentStyle={tooltipStyle}
            labelStyle={{ color: "#e4e4e7" }}
          />
          <Line
            yAxisId="left"
            type="monotone"
            dataKey="value"
            stroke={CHART_COLORS.bullish}
            strokeWidth={2}
            dot={{ fill: CHART_COLORS.bullish, r: 3 }}
          />
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="secondaryValue"
            stroke={CHART_COLORS.neutral}
            strokeWidth={2}
            dot={{ fill: CHART_COLORS.neutral, r: 3 }}
            strokeDasharray="4 2"
          />
          <Legend
            iconType="line"
            wrapperStyle={{ fontSize: "10px", color: CHART_COLORS.text }}
          />
        </ComposedChart>
      </ResponsiveContainer>
      <p className="text-[10px] text-text-secondary mt-1 text-center">
        Solid = EBITDA ($M) · Dashed = Margin (%)
      </p>
    </div>
  );
}

function SegmentChart({ data }: { data: ChartDataset }) {
  return (
    <div className="card">
      <h3 className="text-sm font-semibold text-text-primary mb-3">{data.title}</h3>
      <ResponsiveContainer width="100%" height={200}>
        <ComposedChart data={data.data}>
          <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} />
          <XAxis
            dataKey="date"
            tick={{ fill: CHART_COLORS.text, fontSize: 10 }}
            tickLine={false}
            axisLine={{ stroke: CHART_COLORS.grid }}
          />
          <YAxis
            tick={{ fill: CHART_COLORS.text, fontSize: 10 }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => `$${v}M`}
          />
          <Tooltip
            contentStyle={tooltipStyle}
            labelStyle={{ color: "#e4e4e7" }}
          />
          <Bar
            dataKey="value"
            stackId="a"
            fill={CHART_COLORS.primary}
            name="Diagnostics"
            radius={[2, 2, 0, 0]}
          />
          <Bar
            dataKey="secondaryValue"
            stackId="a"
            fill={CHART_COLORS.secondary}
            name="Data & Apps"
            radius={[2, 2, 0, 0]}
          />
          <Legend
            iconType="rect"
            wrapperStyle={{ fontSize: "10px", color: CHART_COLORS.text }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

function GrossMarginChart({ data }: { data: ChartDataset }) {
  return (
    <div className="card">
      <h3 className="text-sm font-semibold text-text-primary mb-3">{data.title}</h3>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data.data}>
          <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} />
          <XAxis
            dataKey="date"
            tick={{ fill: CHART_COLORS.text, fontSize: 10 }}
            tickLine={false}
            axisLine={{ stroke: CHART_COLORS.grid }}
          />
          <YAxis
            tick={{ fill: CHART_COLORS.text, fontSize: 10 }}
            tickLine={false}
            axisLine={false}
            domain={[50, 62]}
            tickFormatter={(v) => `${v}%`}
          />
          <Tooltip
            contentStyle={tooltipStyle}
            labelStyle={{ color: "#e4e4e7" }}
            formatter={(v: number) => [`${v}%`, "Gross Margin"]}
          />
          <ReferenceLine
            y={58}
            stroke={CHART_COLORS.bullish}
            strokeDasharray="3 3"
            label={{
              value: "Target 58%",
              fill: CHART_COLORS.bullish,
              fontSize: 9,
              position: "right",
            }}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke={CHART_COLORS.bullish}
            strokeWidth={2}
            dot={{ fill: CHART_COLORS.bullish, r: 3 }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

function InsiderSalesChart({ data }: { data: ChartDataset }) {
  return (
    <div className="card">
      <h3 className="text-sm font-semibold text-text-primary mb-3">{data.title}</h3>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data.data}>
          <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} />
          <XAxis
            dataKey="date"
            tick={{ fill: CHART_COLORS.text, fontSize: 10 }}
            tickLine={false}
            axisLine={{ stroke: CHART_COLORS.grid }}
          />
          <YAxis
            tick={{ fill: CHART_COLORS.text, fontSize: 10 }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => `$${v}M`}
          />
          <Tooltip
            contentStyle={tooltipStyle}
            labelStyle={{ color: "#e4e4e7" }}
            formatter={(v: number) => [`$${v}M`, "Insider Sales"]}
          />
          <Bar
            dataKey="value"
            fill={CHART_COLORS.bearish}
            radius={[2, 2, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

function ScoreHistoryChart({ data }: { data: ChartDataset }) {
  return (
    <div className="card">
      <h3 className="text-sm font-semibold text-text-primary mb-3">{data.title}</h3>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={data.data}>
          <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} />
          <XAxis
            dataKey="date"
            tick={{ fill: CHART_COLORS.text, fontSize: 10 }}
            tickLine={false}
            axisLine={{ stroke: CHART_COLORS.grid }}
          />
          <YAxis
            tick={{ fill: CHART_COLORS.text, fontSize: 10 }}
            tickLine={false}
            axisLine={false}
            domain={[30, 80]}
          />
          <Tooltip
            contentStyle={tooltipStyle}
            labelStyle={{ color: "#e4e4e7" }}
          />
          {/* Green zone (strong) */}
          <ReferenceLine
            y={80}
            stroke="#22c55e20"
            strokeDasharray="3 3"
            label={{ value: "Strong", fill: "#22c55e60", fontSize: 9 }}
          />
          {/* Yellow zone */}
          <ReferenceLine
            y={65}
            stroke="#eab30820"
            strokeDasharray="3 3"
            label={{ value: "Constructive", fill: "#eab30860", fontSize: 9 }}
          />
          {/* Red zone */}
          <ReferenceLine
            y={50}
            stroke="#ef444420"
            strokeDasharray="3 3"
            label={{ value: "Neutral", fill: "#ef444460", fontSize: 9 }}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke={CHART_COLORS.primary}
            fill={CHART_COLORS.primary + "20"}
            strokeWidth={2}
            dot={{ fill: CHART_COLORS.primary, r: 4 }}
            activeDot={{ r: 6 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ChartsGrid(props: ChartsGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
      <RevenueChart data={props.revenueChart} />
      <EBITDAChart data={props.ebitdaChart} />
      <SegmentChart data={props.segmentChart} />
      <GrossMarginChart data={props.grossMarginChart} />
      <InsiderSalesChart data={props.insiderSalesChart} />
      <ScoreHistoryChart data={props.scoreHistoryChart} />
    </div>
  );
}
