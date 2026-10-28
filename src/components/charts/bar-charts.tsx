"use client";

import { useState } from "react";

import { ChartTooltip } from "./tooltip";
import { barPath, formatNumber, hBarPath, labelStride, niceMax, ticks, type Point } from "./scale";

const GAP = 2;

/** Vertical bars, one series. Magnitude over a time axis. */
export function BarChart({
  width,
  data,
  height = 280,
  token = "--series-1",
}: {
  width: number;
  data: Point[];
  height?: number;
  token?: string;
}) {
  const [active, setActive] = useState<number | null>(null);
  const margin = { top: 18, right: 16, bottom: 36, left: 48 };
  const plotWidth = Math.max(width - margin.left - margin.right, 10);
  const plotHeight = height - margin.top - margin.bottom;
  const max = niceMax(Math.max(...data.map((d) => d.value)));
  const slot = plotWidth / data.length;
  const barWidth = Math.max(slot - GAP * 2, 4);
  const stride = labelStride(data.length, plotWidth, 72);

  return (
    <div className="relative">
      <svg
        width={width}
        height={height}
        aria-hidden="true"
        className="chart-mark block overflow-visible"
        onPointerLeave={() => setActive(null)}
      >
        {ticks(max).map((tick) => (
          <g key={tick}>
            <line
              x1={margin.left}
              x2={margin.left + plotWidth}
              y1={margin.top + plotHeight - (tick / max) * plotHeight}
              y2={margin.top + plotHeight - (tick / max) * plotHeight}
              stroke="var(--series-grid)"
              strokeWidth={1}
            />
            <text
              x={margin.left - 10}
              y={margin.top + plotHeight - (tick / max) * plotHeight + 4}
              textAnchor="end"
              className="fill-[var(--muted-foreground)] text-[12px] tabular-nums"
            >
              {formatNumber(tick)}
            </text>
          </g>
        ))}

        {data.map((d, i) => {
          const barHeight = (d.value / max) * plotHeight;
          const x = margin.left + slot * i + (slot - barWidth) / 2;
          const y = margin.top + plotHeight - barHeight;
          return (
            <g key={d.label}>
              <path
                d={barPath(x, y, barWidth, barHeight)}
                fill={`var(${token})`}
                opacity={active === null || active === i ? 1 : 0.55}
              />
              {(data.length - 1 - i) % stride === 0 ? (
                <text
                  x={x + barWidth / 2}
                  y={height - 12}
                  textAnchor="middle"
                  className="fill-[var(--muted-foreground)] text-[12px]"
                >
                  {d.label}
                </text>
              ) : null}
              <rect
                x={margin.left + slot * i}
                y={margin.top}
                width={slot}
                height={plotHeight}
                fill="transparent"
                onPointerEnter={() => setActive(i)}
              />
            </g>
          );
        })}
      </svg>

      {active !== null ? (
        <ChartTooltip
          x={margin.left + slot * active + slot / 2}
          y={margin.top + plotHeight - (data[active].value / max) * plotHeight}
          containerWidth={width}
        >
          <span className="block font-semibold">{data[active].label}</span>
          <span className="tabular-nums">{formatNumber(data[active].value)}</span>
        </ChartTooltip>
      ) : null}
    </div>
  );
}

/**
 * Horizontal bars, sorted, one hue. Identity lives in the written category
 * label beside each bar, so no colour is carrying meaning here at all.
 */
export function HBarChart({
  width,
  data,
  token = "--series-1",
  unitLabel = "",
}: {
  width: number;
  data: Point[];
  token?: string;
  unitLabel?: string;
}) {
  const rowHeight = 38;
  // Label column scales with the chart, and text is truncated to what that
  // column can actually hold — a long sector name used to run under its bar.
  const labelWidth = Math.round(Math.min(Math.max(width * 0.34, 132), 250));
  const charBudget = Math.floor(labelWidth / 6.9);
  const valueWidth = 56;
  const plotWidth = Math.max(width - labelWidth - valueWidth, 40);
  const max = Math.max(...data.map((d) => d.value));
  const height = data.length * rowHeight + 8;

  return (
    <svg width={width} height={height} aria-hidden="true" className="chart-mark block">
      {data.map((d, i) => {
        const barWidth = Math.max((d.value / max) * plotWidth, 3);
        const y = i * rowHeight + 6;
        return (
          <g key={d.label}>
            <text
              x={0}
              y={y + rowHeight / 2 - 2}
              dominantBaseline="middle"
              className="fill-[var(--foreground)] text-[13px]"
            >
              {d.label.length > charBudget ? `${d.label.slice(0, charBudget - 1)}…` : d.label}
            </text>
            <path
              d={hBarPath(labelWidth, y + 6, barWidth, rowHeight - 18)}
              fill={`var(${token})`}
            />
            <text
              x={labelWidth + barWidth + 10}
              y={y + rowHeight / 2 - 2}
              dominantBaseline="middle"
              className="fill-[var(--foreground)] text-[13px] font-semibold tabular-nums"
            >
              {formatNumber(d.value)}
              {unitLabel}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export interface GroupedRow {
  label: string;
  values: [number, number];
}

/**
 * Two series on one axis. The second series also carries a diagonal texture,
 * so the pair stays separable in greyscale, in print, and for a reader who
 * cannot distinguish the two hues.
 */
export function GroupedBarChart({
  width,
  data,
  seriesLabels,
  height = 300,
}: {
  width: number;
  data: GroupedRow[];
  seriesLabels: [string, string];
  height?: number;
}) {
  const [active, setActive] = useState<number | null>(null);
  const margin = { top: 18, right: 16, bottom: 36, left: 48 };
  const plotWidth = Math.max(width - margin.left - margin.right, 10);
  const plotHeight = height - margin.top - margin.bottom;
  const max = niceMax(Math.max(...data.flatMap((d) => d.values)));
  const slot = plotWidth / data.length;
  const barWidth = Math.max((slot - GAP * 4) / 2, 4);

  return (
    <div className="relative">
      <svg
        width={width}
        height={height}
        aria-hidden="true"
        className="chart-mark block overflow-visible"
        onPointerLeave={() => setActive(null)}
      >
        <defs>
          <pattern id="hatch" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
            <rect width="6" height="6" fill="var(--series-2)" />
            <line x1="0" y1="0" x2="0" y2="6" stroke="var(--card)" strokeWidth="2.2" />
          </pattern>
        </defs>

        {ticks(max).map((tick) => (
          <g key={tick}>
            <line
              x1={margin.left}
              x2={margin.left + plotWidth}
              y1={margin.top + plotHeight - (tick / max) * plotHeight}
              y2={margin.top + plotHeight - (tick / max) * plotHeight}
              stroke="var(--series-grid)"
              strokeWidth={1}
            />
            <text
              x={margin.left - 10}
              y={margin.top + plotHeight - (tick / max) * plotHeight + 4}
              textAnchor="end"
              className="fill-[var(--muted-foreground)] text-[12px] tabular-nums"
            >
              {formatNumber(tick)}
            </text>
          </g>
        ))}

        {data.map((row, i) => {
          const groupX = margin.left + slot * i + (slot - barWidth * 2 - GAP) / 2;
          return (
            <g key={row.label} opacity={active === null || active === i ? 1 : 0.55}>
              {row.values.map((value, seriesIndex) => {
                const barHeight = (value / max) * plotHeight;
                const x = groupX + (barWidth + GAP) * seriesIndex;
                const y = margin.top + plotHeight - barHeight;
                return (
                  <path
                    key={seriesIndex}
                    d={barPath(x, y, barWidth, barHeight)}
                    fill={seriesIndex === 0 ? "var(--series-1)" : "url(#hatch)"}
                  />
                );
              })}
              <text
                x={groupX + barWidth}
                y={height - 12}
                textAnchor="middle"
                className="fill-[var(--muted-foreground)] text-[12px]"
              >
                {row.label}
              </text>
              <rect
                x={margin.left + slot * i}
                y={margin.top}
                width={slot}
                height={plotHeight}
                fill="transparent"
                onPointerEnter={() => setActive(i)}
              />
            </g>
          );
        })}
      </svg>

      {active !== null ? (
        <ChartTooltip
          x={margin.left + slot * active + slot / 2}
          y={margin.top + plotHeight - (Math.max(...data[active].values) / max) * plotHeight}
          containerWidth={width}
        >
          <span className="block font-semibold">{data[active].label}</span>
          <span className="block tabular-nums">
            {seriesLabels[0]}: {formatNumber(data[active].values[0])}
          </span>
          <span className="block tabular-nums">
            {seriesLabels[1]}: {formatNumber(data[active].values[1])}
          </span>
        </ChartTooltip>
      ) : null}
    </div>
  );
}
