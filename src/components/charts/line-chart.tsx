"use client";

import { useState } from "react";

import { ChartTooltip } from "./tooltip";
import { formatNumber, labelStride, niceMax, ticks, type Point } from "./scale";

const MARGIN = { top: 18, right: 20, bottom: 36, left: 48 };

export function LineChart({
  width,
  data,
  height = 280,
  token = "--series-1",
  valueSuffix = "",
}: {
  width: number;
  data: Point[];
  height?: number;
  token?: string;
  valueSuffix?: string;
}) {
  const [active, setActive] = useState<number | null>(null);

  const plotWidth = Math.max(width - MARGIN.left - MARGIN.right, 10);
  const plotHeight = height - MARGIN.top - MARGIN.bottom;
  const max = niceMax(Math.max(...data.map((d) => d.value)));
  const stride = labelStride(data.length, plotWidth, 72);

  const x = (index: number) =>
    MARGIN.left + (data.length === 1 ? plotWidth / 2 : (plotWidth / (data.length - 1)) * index);
  const y = (value: number) => MARGIN.top + plotHeight - (value / max) * plotHeight;

  const line = data.map((d, i) => `${i === 0 ? "M" : "L"}${x(i)},${y(d.value)}`).join(" ");
  const area = `${line} L${x(data.length - 1)},${MARGIN.top + plotHeight} L${x(0)},${MARGIN.top + plotHeight} Z`;
  const last = data[data.length - 1];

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
          <linearGradient id="line-fade" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={`var(${token})`} stopOpacity="0.18" />
            <stop offset="100%" stopColor={`var(${token})`} stopOpacity="0" />
          </linearGradient>
        </defs>

        {ticks(max).map((tick) => (
          <g key={tick}>
            <line
              x1={MARGIN.left}
              x2={MARGIN.left + plotWidth}
              y1={y(tick)}
              y2={y(tick)}
              stroke="var(--series-grid)"
              strokeWidth={1}
            />
            <text
              x={MARGIN.left - 10}
              y={y(tick) + 4}
              textAnchor="end"
              className="fill-[var(--muted-foreground)] text-[12px] tabular-nums"
            >
              {formatNumber(tick)}
            </text>
          </g>
        ))}

        <path d={area} fill="url(#line-fade)" />
        <path
          d={line}
          fill="none"
          stroke={`var(${token})`}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {data.map((d, i) => (
          <g key={d.label}>
            {(i === active || i === data.length - 1) && (
              <circle
                cx={x(i)}
                cy={y(d.value)}
                r={5}
                fill={`var(${token})`}
                stroke="var(--card)"
                strokeWidth={2}
              />
            )}
            {(data.length - 1 - i) % stride === 0 ? (
              <text
                x={x(i)}
                y={height - 12}
                textAnchor={i === data.length - 1 ? "end" : i === 0 ? "start" : "middle"}
                className="fill-[var(--muted-foreground)] text-[12px]"
              >
                {d.label}
              </text>
            ) : null}
          </g>
        ))}

        {/* One direct label, on the point that matters: the latest value. */}
        <text
          x={x(data.length - 1)}
          y={y(last.value) - 14}
          textAnchor="end"
          className="fill-[var(--foreground)] text-[13px] font-semibold tabular-nums"
        >
          {formatNumber(last.value)}
          {valueSuffix}
        </text>

        {active !== null ? (
          <line
            x1={x(active)}
            x2={x(active)}
            y1={MARGIN.top}
            y2={MARGIN.top + plotHeight}
            stroke="var(--border-strong)"
            strokeWidth={1}
            strokeDasharray="3 3"
          />
        ) : null}

        {/* Hit targets are wider than the marks. */}
        {data.map((d, i) => (
          <rect
            key={`hit-${d.label}`}
            x={x(i) - plotWidth / data.length / 2}
            y={MARGIN.top}
            width={plotWidth / data.length}
            height={plotHeight}
            fill="transparent"
            onPointerEnter={() => setActive(i)}
          />
        ))}
      </svg>

      {active !== null ? (
        <ChartTooltip x={x(active)} y={y(data[active].value)} containerWidth={width}>
          <span className="block font-semibold">{data[active].label}</span>
          <span className="tabular-nums">
            {formatNumber(data[active].value)}
            {valueSuffix}
          </span>
        </ChartTooltip>
      ) : null}
    </div>
  );
}
