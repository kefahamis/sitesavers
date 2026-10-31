"use client";

import type { ReactNode } from "react";

import { useContainerWidth } from "@/components/charts/use-container-width";

const TICK = "fill-[var(--muted-foreground)] text-xs";
const MIN_WIDTH = 280;

/** Draws at the measured width, so chart text keeps its real size on a phone. */
function Measured({ height, children }: { height: number; children: (width: number) => ReactNode }) {
  const { ref, width } = useContainerWidth();
  const drawn = Math.max(width, MIN_WIDTH);
  return (
    <div ref={ref} className="min-w-0">
      <svg aria-hidden="true" width={drawn} height={height} viewBox={`0 0 ${drawn} ${height}`} className="block max-w-full">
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

export function MembersChart({ data }: { data: { month: string; total: number; fresh: number }[] }) {
  const height = 290;
  const [top, bottom] = [64, 250];
  const y = (share: number) => bottom - share * (bottom - top);
  const peak = data.reduce((best, d) => (d.fresh > best.fresh ? d : best), data[0]);

  return (
    <Measured height={height}>
      {(width) => {
        const [left, right] = [34, width - 26];
        const band = (right - left) / data.length;
        const cx = (i: number) => left + band * (i + 0.5);
        const bar = Math.min(20, band * 0.5);
        const line = data.map((d, i) => `${cx(i)},${y(d.total / 500)}`).join(" ");
        const peakX = cx(data.indexOf(peak));
        return (
          <>
            {[0, 0.2, 0.4, 0.6, 0.8, 1].map((tick) => (
              <g key={tick}>
                <line x1={left} x2={right} y1={y(tick)} y2={y(tick)} strokeDasharray="4 6" className="stroke-[var(--series-grid)]" />
                <text x={left - 8} y={y(tick) + 4} textAnchor="end" className={TICK}>{tick * 500}</text>
                <text x={right + 6} y={y(tick) + 4} className={TICK}>{tick * 40}</text>
              </g>
            ))}
            {data.map((d, i) => {
              const h = (d.fresh / 40) * (bottom - top);
              return (
                <rect
                  key={d.month}
                  x={cx(i) - bar / 2}
                  y={bottom - h}
                  width={bar}
                  height={h}
                  rx={bar / 2}
                  className="chart-mark fill-[var(--data-4)]"
                />
              );
            })}
            <polyline points={line} fill="none" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" className="chart-mark stroke-[var(--data-2)]" />
            {data.map((d, i) => (
              <circle
                key={d.month}
                cx={cx(i)}
                cy={y(d.total / 500)}
                r={d === peak ? 6.5 : 4}
                strokeWidth={d === peak ? 3 : 2.5}
                className={d === peak ? "chart-mark fill-[var(--highlight)] stroke-[var(--card)]" : "chart-mark fill-[var(--card)] stroke-[var(--data-2)]"}
              />
            ))}
            <Callout
              x={clamp(peakX - 72, left, right - 144)}
              y={2}
              width={144}
              lines={[`${peak.total} members`, `${peak.fresh} new in ${peak.month}`]}
            />
            {data.map((d, i) => (
              <text key={d.month} x={cx(i)} y={274} textAnchor="middle" className={TICK}>{d.month}</text>
            ))}
          </>
        );
      }}
    </Measured>
  );
}

export function QuarterChart({ data }: { data: { quarter: string; people: number; sessions: number }[] }) {
  const height = 270;
  const [top, bottom] = [34, 210];
  const peak = data.reduce((best, d) => (d.people > best.people ? d : best), data[0]);

  return (
    <Measured height={height}>
      {(width) => {
        const band = width / data.length;
        const bar = Math.min(44, band * 0.5);
        return data.map((d, i) => {
          const cx = band * (i + 0.5);
          const h = (d.people / 800) * (bottom - top);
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
  const height = 270;
  const [top, bottom] = [60, 240];
  const y = (value: number) => bottom - (value / 6000) * (bottom - top);
  const peak = data.reduce((best, d) => (d.visits > best.visits ? d : best), data[0]);

  return (
    <Measured height={height}>
      {(width) => {
        const [left, right] = [34, width - 4];
        const band = (right - left) / data.length;
        const bar = Math.min(18, band * 0.32);
        const peakX = left + band * (data.indexOf(peak) + 0.5);
        return (
          <>
            {[0, 2000, 4000, 6000].map((tick) => (
              <g key={tick}>
                <line x1={left} x2={right} y1={y(tick)} y2={y(tick)} strokeDasharray="4 6" className="stroke-[var(--series-grid)]" />
                <text x={left - 8} y={y(tick) + 4} textAnchor="end" className={TICK}>{tick ? `${tick / 1000}K` : 0}</text>
              </g>
            ))}
            {data.map((d, i) => {
              const cx = left + band * (i + 0.5);
              return (
                <g key={d.month}>
                  <rect x={cx - bar - 2} y={y(d.visits)} width={bar} height={bottom - y(d.visits)} rx={bar / 2} className="chart-mark fill-[var(--data-4)]" />
                  <rect
                    x={cx + 2}
                    y={y(d.unique)}
                    width={bar}
                    height={bottom - y(d.unique)}
                    rx={bar / 2}
                    className={d === peak ? "chart-mark fill-[var(--highlight)]" : "chart-mark fill-[var(--data-2)]"}
                  />
                  <text x={cx} y={260} textAnchor="middle" className={TICK}>{d.month}</text>
                </g>
              );
            })}
            <Callout
              x={clamp(peakX - 70, left, right - 140)}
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
  const total = segments.reduce((sum, s) => sum + s.value, 0);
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
