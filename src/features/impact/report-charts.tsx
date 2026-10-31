"use client";

import type { ReactNode } from "react";

import { useContainerWidth } from "@/components/charts/use-container-width";

const TICK = "fill-[var(--muted-foreground)] text-xs";
const MIN_WIDTH = 240;

/** Draws at the measured width, so chart text keeps its real size on a phone. */
function Measured({ height, children }: { height: number | ((width: number) => number); children: (width: number) => ReactNode }) {
  const { ref, width } = useContainerWidth();
  const drawn = Math.max(width, MIN_WIDTH);
  const tall = typeof height === "function" ? height(drawn) : height;
  return (
    <div ref={ref} className="min-w-0">
      <svg aria-hidden="true" width={drawn} height={tall} viewBox={`0 0 ${drawn} ${tall}`} className="block max-w-full">
        {children(drawn)}
      </svg>
    </div>
  );
}

/** The dark label over a chart's standout value. */
function Callout({ x, y, width, lines }: { x: number; y: number; width: number; lines: string[] }) {
  return (
    <g>
      <rect x={x} y={y} width={width} height={10 + lines.length * 18} rx={12} className="fill-[var(--brand-deep)]" />
      {lines.map((line, index) => (
        <text key={line} x={x + 12} y={y + 21 + index * 18} className="fill-[var(--brand-foreground)] text-xs font-bold">
          {line}
        </text>
      ))}
    </g>
  );
}

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

/** An axis top just above the data, whose quarters are mostly whole numbers. */
function niceMax(value: number) {
  if (value <= 4) return 4;
  const step = 10 ** Math.floor(Math.log10(value));
  return ([1, 1.2, 1.6, 2, 2.4, 3.2, 4, 4.8, 6, 8, 10].find((m) => m * step >= value) ?? 10) * step;
}

/** Twelve month names will not fit a phone: label every other one there. */
const monthLabel = (band: number, index: number) => band >= 30 || index % 2 === 0;

export function QuarterChart({ data }: { data: { quarter: string; people: number; sessions: number }[] }) {
  const height = 270;
  const [top, bottom] = [34, 210];
  const peak = data.reduce((best, d) => (d.people > best.people ? d : best), data[0]);
  const max = niceMax(peak.people * 1.1);

  return (
    <Measured height={height}>
      {(width) => {
        const band = width / data.length;
        const bar = Math.min(44, band * 0.5);
        return data.map((d, i) => {
          const cx = band * (i + 0.5);
          const h = (d.people / max) * (bottom - top);
          return (
            <g key={d.quarter}>
              <rect x={cx - bar / 2} y={top} width={bar} height={bottom - top} rx={bar / 2} className="fill-[var(--report-track)]" />
              <rect
                x={cx - bar / 2}
                y={bottom - h}
                width={bar}
                height={h}
                rx={bar / 2}
                className={d === peak ? "chart-mark fill-[var(--data-2)]" : "chart-mark fill-[var(--data-4)]"}
              />
              <text x={cx} y={bottom - h - 8} textAnchor="middle" className="fill-[var(--foreground)] text-[0.8125rem] font-bold">
                {d.people}
              </text>
              <text x={cx} y={232} textAnchor="middle" className="fill-[var(--foreground)] text-[0.8125rem] font-bold">{d.quarter}</text>
              <text x={cx} y={252} textAnchor="middle" className={TICK}>{d.sessions} sessions</text>
            </g>
          );
        });
      }}
    </Measured>
  );
}

export function VisitsChart({ data }: { data: { month: string; visits: number; unique: number }[] }) {
  const height = 290;
  const [top, bottom] = [60, 250];
  const max = niceMax(Math.max(...data.map((d) => d.visits)));
  const y = (value: number) => bottom - (value / max) * (bottom - top);
  const peak = data.reduce((best, d) => (d.visits > best.visits ? d : best), data[0]);

  return (
    <Measured height={height}>
      {(width) => {
        const [left, right] = [40, width - 8];
        const band = (right - left) / data.length;
        const cx = (i: number) => left + band * (i + 0.5);
        const points = (key: "visits" | "unique") => data.map((d, i) => `${cx(i)},${y(d[key])}`).join(" ");
        return (
          <>
            {[0, 0.25, 0.5, 0.75, 1].map((tick) => (
              <g key={tick}>
                <line x1={left} x2={right} y1={y(tick * max)} y2={y(tick * max)} strokeDasharray="4 6" className="stroke-[var(--series-grid)]" />
                <text x={left - 8} y={y(tick * max) + 4} textAnchor="end" className={TICK}>{(tick * max).toLocaleString("en-KE")}</text>
              </g>
            ))}
            <polyline points={points("unique")} fill="none" strokeWidth={3} strokeDasharray="7 5" strokeLinecap="round" strokeLinejoin="round" className="chart-mark stroke-[var(--data-4)]" />
            <polyline points={points("visits")} fill="none" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" className="chart-mark stroke-[var(--data-2)]" />
            {data.map((d, i) => (
              <g key={d.month}>
                <title>{`${d.month}: ${d.visits.toLocaleString("en-KE")} visits, ${d.unique.toLocaleString("en-KE")} unique visitors`}</title>
                <rect x={cx(i) - 3.5} y={y(d.unique) - 3.5} width={7} height={7} strokeWidth={2} className="chart-mark fill-[var(--card)] stroke-[var(--data-4)]" />
                <circle cx={cx(i)} cy={y(d.visits)} r={4} strokeWidth={2.5} className="chart-mark fill-[var(--card)] stroke-[var(--data-2)]" />
                {monthLabel(band, i) ? <text x={cx(i)} y={274} textAnchor="middle" className={TICK}>{d.month}</text> : null}
              </g>
            ))}
            <Callout
              x={clamp(cx(data.indexOf(peak)) - 70, left, right - 140)}
              y={0}
              width={140}
              lines={[`${peak.month}: ${peak.visits.toLocaleString("en-KE")} visits`, `${peak.unique.toLocaleString("en-KE")} unique`]}
            />
          </>
        );
      }}
    </Measured>
  );
}

/** One measure by month, as bars for counts or a line for something that builds. */
export function MonthChart({ data, unit, shape }: { data: { month: string; value: number }[]; unit: string; shape: "bars" | "line" }) {
  const height = 230;
  const [top, bottom] = [24, 196];
  const max = niceMax(Math.max(...data.map((d) => d.value)));
  const y = (value: number) => bottom - (value / max) * (bottom - top);

  return (
    <Measured height={height}>
      {(width) => {
        const [left, right] = [34, width - 4];
        const band = (right - left) / data.length;
        const cx = (i: number) => left + band * (i + 0.5);
        const bar = Math.min(24, band * 0.6);
        const peak = data.reduce((best, d) => (d.value > best.value ? d : best), data[0]);
        return (
          <>
            {[0, 0.25, 0.5, 0.75, 1].map((tick) => (
              <g key={tick}>
                <line x1={left} x2={right} y1={y(tick * max)} y2={y(tick * max)} strokeDasharray="4 6" className="stroke-[var(--series-grid)]" />
                <text x={left - 8} y={y(tick * max) + 4} textAnchor="end" className={TICK}>{Number.isInteger(tick * max) ? tick * max : ""}</text>
              </g>
            ))}
            {shape === "line" ? (
              <polyline points={data.map((d, i) => `${cx(i)},${y(d.value)}`).join(" ")} fill="none" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" className="chart-mark stroke-[var(--data-2)]" />
            ) : null}
            {data.map((d, i) => (
              <g key={d.month}>
                <title>{`${d.month}: ${d.value} ${unit}`}</title>
                {shape === "bars" ? (
                  <rect x={cx(i) - bar / 2} y={y(d.value)} width={bar} height={bottom - y(d.value)} rx={4} className="chart-mark fill-[var(--data-2)]" />
                ) : (
                  <circle cx={cx(i)} cy={y(d.value)} r={4} strokeWidth={2.5} className="chart-mark fill-[var(--card)] stroke-[var(--data-2)]" />
                )}
                {(d === peak || (shape === "line" && i === 0)) && d.value > 0 ? (
                  <text x={cx(i)} y={y(d.value) - 10} textAnchor="middle" className="fill-[var(--foreground)] text-xs font-bold">{d.value}</text>
                ) : null}
                {monthLabel(band, i) ? <text x={cx(i)} y={218} textAnchor="middle" className={TICK}>{d.month}</text> : null}
              </g>
            ))}
          </>
        );
      }}
    </Measured>
  );
}

const wrapLabel = (label: string) => {
  const lines: string[] = [];
  label.split(" ").forEach((word) => {
    const last = lines[lines.length - 1];
    if (last && `${last} ${word}`.length <= 11) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  });
  return lines;
};

/**
 * A bar chart with a value axis. Columns need room for their names, so where a
 * column would be too thin it draws as rows instead. Rows hold the name beside
 * the bar when it fits and above it on a phone.
 */
export function BarChart({
  rows,
  unit,
  token = "--data-2",
  suffix = "",
  columns = false,
}: {
  rows: { label: string; value: number }[];
  unit: string;
  token?: string;
  suffix?: string;
  columns?: boolean;
}) {
  const largest = Math.max(...rows.map((row) => row.value));
  const max = niceMax(largest);
  const ticks = [0, 0.25, 0.5, 0.75, 1].filter((tick) => Number.isInteger(tick * max));
  const asColumns = (width: number) => columns && (width - 40) / rows.length >= 64;
  const stacked = (width: number) => width < 400;
  const rowHeight = (width: number) => (stacked(width) ? 50 : 38);
  const value = (n: number) => `${n.toLocaleString("en-KE")}${suffix}`;

  return (
    <Measured height={(width) => (asColumns(width) ? 280 : rows.length * rowHeight(width) + 26)}>
      {(width) => {
        if (asColumns(width)) {
          const [left, right, top, bottom] = [40, width, 24, 228];
          const band = (right - left) / rows.length;
          const bar = Math.min(44, band * 0.55);
          const y = (n: number) => bottom - (n / max) * (bottom - top);
          return (
            <>
              {ticks.map((tick) => (
                <g key={tick}>
                  <line x1={left} x2={right} y1={y(tick * max)} y2={y(tick * max)} strokeDasharray="4 6" className="stroke-[var(--series-grid)]" />
                  <text x={left - 8} y={y(tick * max) + 4} textAnchor="end" className={TICK}>{value(tick * max)}</text>
                </g>
              ))}
              {rows.map((row, i) => {
                const cx = left + band * (i + 0.5);
                return (
                  <g key={row.label}>
                    <title>{`${row.label}: ${value(row.value)} ${unit}`}</title>
                    <rect x={cx - bar / 2} y={y(row.value)} width={bar} height={bottom - y(row.value)} rx={4} className="chart-mark" style={{ fill: `var(${token})` }} />
                    <text x={cx} y={y(row.value) - 8} textAnchor="middle" className="fill-[var(--foreground)] text-xs font-bold">{value(row.value)}</text>
                    {wrapLabel(row.label).map((line, index) => (
                      <text key={line} x={cx} y={246 + index * 15} textAnchor="middle" className={TICK}>{line}</text>
                    ))}
                  </g>
                );
              })}
            </>
          );
        }

        const above = stacked(width);
        const height = rowHeight(width);
        const left = above ? 0 : Math.min(width * 0.5, Math.max(...rows.map((row) => row.label.length)) * 6.9 + 12);
        const right = width - 44;
        const axis = rows.length * height;
        const x = (n: number) => left + (n / max) * (right - left);
        return (
          <>
            {ticks.map((tick) => (
              <g key={tick}>
                <line x1={x(tick * max)} x2={x(tick * max)} y1={0} y2={axis} strokeDasharray="4 6" className="stroke-[var(--series-grid)]" />
                <text x={x(tick * max)} y={axis + 18} textAnchor={tick === 0 && above ? "start" : tick === 1 ? "end" : "middle"} className={TICK}>{value(tick * max)}</text>
              </g>
            ))}
            {rows.map((row, i) => {
              const barY = i * height + (above ? 26 : 10);
              return (
                <g key={row.label}>
                  <title>{`${row.label}: ${value(row.value)} ${unit}`}</title>
                  <text x={0} y={above ? barY - 8 : barY + 13} className="fill-[var(--foreground)] text-[0.8125rem] font-semibold">{row.label}</text>
                  <rect x={left} y={barY} width={x(row.value) - left} height={18} rx={4} className="chart-mark" style={{ fill: `var(${token})` }} />
                  <text x={x(row.value) + 6} y={barY + 13} className="fill-[var(--foreground)] text-xs font-bold">{value(row.value)}</text>
                </g>
              );
            })}
          </>
        );
      }}
    </Measured>
  );
}

/**
 * Segments run clockwise from the top in the same order as the list beside
 * them. `selected` leaves one segment in colour and rests the others on the
 * track, for the sector filter.
 */
export function Donut({
  size,
  thickness,
  segments,
  centre,
  caption,
  selected,
}: {
  size: number;
  thickness: number;
  segments: { label: string; value: number; token: string }[];
  centre: string;
  caption?: string;
  selected?: string;
}) {
  const r = (size - thickness) / 2 - 1;
  const c = 2 * Math.PI * r;
  const total = segments.reduce((sum, s) => sum + s.value, 0) || 1;
  const gap = 4;
  const offsets = segments.map((_, i) => segments.slice(0, i).reduce((sum, s) => sum + (s.value / total) * c, 0));

  return (
    <svg aria-hidden="true" width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="shrink-0">
      <g transform={`rotate(-90 ${size / 2} ${size / 2})`} fill="none" strokeWidth={thickness}>
        {segments.map((s, i) => {
          const length = (s.value / total) * c;
          return (
            <circle
              key={s.label}
              cx={size / 2}
              cy={size / 2}
              r={r}
              className="chart-mark"
              style={{ stroke: !selected || selected === s.label ? `var(${s.token})` : "var(--report-track)" }}
              strokeDasharray={`${Math.max(length - gap, 1)} ${c}`}
              strokeDashoffset={-offsets[i]}
            />
          );
        })}
      </g>
      <text x={size / 2} y={size / 2 + (caption ? -2 : 8)} textAnchor="middle" className="fill-[var(--foreground)] font-title text-2xl font-bold">
        {centre}
      </text>
      {caption ? (
        <text x={size / 2} y={size / 2 + 20} textAnchor="middle" className="fill-[var(--muted-foreground)] text-[0.8125rem]">
          {caption}
        </text>
      ) : null}
    </svg>
  );
}
