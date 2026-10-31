"use client";

import { createContext, useContext, useId, useState, type ReactNode } from "react";
import { ChartColumn, Download, Table2, type LucideIcon } from "lucide-react";

import { downloadCsv } from "@/components/charts/csv";
import { Button } from "@/components/ui/button";

/** The page-wide "View charts as tables" switch. */
export const TablesContext = createContext(false);

export interface FigureTable {
  headers: string[];
  rows: (string | number)[][];
}

export function Tile({
  icon: Icon,
  tone = "soft",
  size = "md",
}: {
  icon: LucideIcon;
  tone?: "soft" | "white" | "brand" | "highlight";
  size?: "md" | "lg";
}) {
  const tones = {
    soft: "bg-[var(--report-tile)] text-[var(--brand-text)]",
    white: "bg-[var(--on-brand-tile)] text-[var(--on-brand-tile-ink)]",
    brand: "bg-[var(--brand-deep)] text-[var(--brand-foreground)]",
    highlight: "bg-[var(--highlight)] text-[var(--highlight-ink)]",
  };
  return (
    <span
      aria-hidden="true"
      className={`report-tile grid shrink-0 place-items-center rounded-[var(--radius-tile)] ${tones[tone]} ${size === "lg" ? "size-11" : "size-9"}`}
    >
      <Icon className={size === "lg" ? "size-5" : "size-[1.125rem]"} strokeWidth={2} />
    </span>
  );
}

const PILL_TONES = {
  good: "bg-[var(--status-good-bg)] text-[var(--status-good-fg)]",
  warn: "bg-[var(--status-warn-bg)] text-[var(--status-warn-fg)]",
  bad: "bg-[var(--status-bad-bg)] text-[var(--status-bad-fg)]",
  next: "bg-[var(--highlight)] text-[var(--highlight-ink)]",
  soft: "bg-[var(--report-track)] text-[var(--brand-text)]",
};

export function Pill({ tone, children, className = "" }: { tone: keyof typeof PILL_TONES; children: ReactNode; className?: string }) {
  return (
    <span className={`report-pill inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-sm font-extrabold ${PILL_TONES[tone]} ${className}`}>
      {children}
    </span>
  );
}

/** Arrow, a spoken word and a number: movement never rests on colour. */
export function Delta({ value }: { value: number }) {
  const up = value >= 0;
  return (
    <Pill tone={up ? "good" : "bad"}>
      <span aria-hidden="true">{up ? "▲" : "▼"}</span>
      <span className="sr-only">{up ? "Up " : "Down "}</span>
      {Math.abs(value).toFixed(1)}%
    </Pill>
  );
}

export function Card({ children, className = "", as: Tag = "article" }: { children: ReactNode; className?: string; as?: "article" | "div" | "li" }) {
  return <Tag className={`report-card min-w-0 rounded-[var(--radius-card)] bg-[var(--card)] p-4 sm:p-6 ${className}`}>{children}</Tag>;
}

export function CardHeading({ icon, children }: { icon: LucideIcon; children: ReactNode }) {
  return (
    <h3 className="flex items-center gap-3 text-xl font-bold">
      <Tile icon={icon} />
      {children}
    </h3>
  );
}

/** Numbered band heading for one impact area. */
export function AreaHeading({ id, number, icon: Icon, title, lead }: { id: string; number: number; icon: LucideIcon; title: string; lead: string }) {
  return (
    <div className="report-area__heading flex items-center gap-4">
      <span aria-hidden="true" className="relative grid size-[3.25rem] shrink-0 place-items-center rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] text-[var(--brand-text)]">
        <Icon className="size-6" strokeWidth={2} />
        <span className="absolute -right-[7px] -top-[7px] grid size-[1.375rem] place-items-center rounded-full bg-[var(--brand-deep)] text-xs font-extrabold text-[var(--brand-foreground)]">
          {number}
        </span>
      </span>
      <div>
        <h2 id={id} className="text-2xl font-bold">
          <span className="sr-only">Area {number}: </span>
          {title}
        </h2>
        <p className="mt-1 text-[var(--muted-foreground)]">{lead}</p>
      </div>
    </div>
  );
}

/** A stat card: tile and label, the figure, then a note. */
export function FactCard({ icon, label, value, note, aside }: { icon: LucideIcon; label: string; value: string; note: string; aside?: ReactNode }) {
  return (
    <Card as="li" className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-3">
          <Tile icon={icon} />
          <span className="text-sm font-bold">{label}</span>
        </span>
        {aside}
      </div>
      <p className="font-title text-[1.75rem] font-bold text-[var(--brand-text)]">{value}</p>
      <p className="text-sm text-[var(--muted-foreground)]">{note}</p>
    </Card>
  );
}

export function ProgressBar({ pct, token = "--data-2", height = "h-1.5", track = "bg-[var(--report-track)]" }: { pct: number; token?: string; height?: string; track?: string }) {
  return (
    <div aria-hidden="true" className={`rounded-full ${height} ${track}`}>
      <div className={`chart-mark rounded-full ${height}`} style={{ width: `${Math.min(pct, 100)}%`, backgroundColor: `var(${token})` }} />
    </div>
  );
}

export function Swatch({ token, round = true }: { token: string; round?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`chart-mark inline-block size-3 shrink-0 ${round ? "rounded-full" : "rounded-[4px]"}`}
      style={{ backgroundColor: `var(${token})` }}
    />
  );
}

export function ReportTable({ title, table }: { title: string; table: FigureTable }) {
  return (
    // A scrolling region has to be reachable and named for keyboard users.
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={`${title}, table`}>
      <table className="w-full border-collapse">
        <caption className="sr-only">{title}</caption>
        <thead>
          <tr className="text-xs uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
            {table.headers.map((header, index) => (
              <th key={header} scope="col" className={`p-3 font-extrabold ${index === 0 ? "text-left" : "text-right"}`}>
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row.join("|")} className="border-t border-[var(--border)]">
              {row.map((cell, index) =>
                index === 0 ? (
                  <th key={index} scope="row" className="p-3 text-left font-bold">
                    {cell}
                  </th>
                ) : (
                  <td key={index} className="p-3 text-right tabular-nums">
                    {typeof cell === "number" ? cell.toLocaleString("en-KE") : cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * Every chart on the report: a visible plain-language summary, the picture or
 * a real table, and its own CSV. The picture is aria-hidden in each chart,
 * because the summary and the table beside it say more than a narrated shape.
 */
export function Figure({
  title,
  icon,
  summary,
  table,
  csvName,
  legend,
  children,
  className = "",
}: {
  title: string;
  icon: LucideIcon;
  summary: string;
  table: FigureTable;
  csvName: string;
  legend?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  const allTables = useContext(TablesContext);
  // This chart's own switch flips whatever the page-wide one says.
  const [flipped, setFlipped] = useState(false);
  const tables = allTables !== flipped;
  const summaryId = useId();

  return (
    <Card className={`report-figure flex flex-col gap-4 ${className}`}>
      <div className="flex flex-wrap justify-between gap-3">
        <div>
          <CardHeading icon={icon}>{title}</CardHeading>
          <p id={summaryId} className="mt-2 text-sm text-[var(--muted-foreground)]">
            {summary}
          </p>
        </div>
        {!tables ? legend : null}
      </div>
      <div className="min-w-0 flex-1">{tables ? <ReportTable title={title} table={table} /> : children}</div>
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="ghost" size="sm" className="-ml-2 min-h-11 font-bold text-[var(--brand-text)]" onClick={() => setFlipped((value) => !value)}>
          {tables ? <ChartColumn aria-hidden="true" className="size-4" /> : <Table2 aria-hidden="true" className="size-4" />}
          {tables ? "View as chart" : "View as table"}
          <span className="sr-only">: {title}</span>
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="-ml-2 min-h-11 font-bold text-[var(--brand-text)]"
          onClick={() => downloadCsv(csvName, table.headers, table.rows)}
        >
          <Download aria-hidden="true" className="size-4" />
          Download CSV
          <span className="sr-only"> for {title}</span>
        </Button>
      </div>
    </Card>
  );
}
