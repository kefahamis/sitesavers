"use client";

import { useId, useState, type ReactNode } from "react";
import { Download, Table2, ChartColumn } from "lucide-react";

import { Button } from "@/components/ui/button";
import { downloadCsv } from "./csv";
import { useContainerWidth } from "./use-container-width";

export interface LegendEntry {
  label: string;
  /** A CSS custom property name, e.g. "--series-1". Never a raw colour. */
  token: string;
  /** Second encoding for the CVD and print case. */
  pattern?: boolean;
}

export interface ChartTable {
  headers: string[];
  rows: (string | number)[][];
}

interface ChartShellProps {
  title: string;
  /**
   * A plain-language sentence saying what the chart shows. This is the
   * accessible equivalent of the picture and is always visible — it is not a
   * tooltip, an alt attribute or a caption that only some readers get.
   */
  summary: string;
  period?: string;
  legend?: LegendEntry[];
  table: ChartTable;
  csvName: string;
  note?: string;
  /** Draw the chart at a measured pixel width so text keeps its real size. */
  children: (width: number) => ReactNode;
}

export function ChartShell({
  title,
  summary,
  period,
  legend,
  table,
  csvName,
  note,
  children,
}: ChartShellProps) {
  const [showTable, setShowTable] = useState(false);
  const { ref, width } = useContainerWidth();
  const titleId = useId();
  const summaryId = useId();
  const regionId = useId();

  return (
    <figure
      aria-labelledby={titleId}
      aria-describedby={summaryId}
      className="chart-card min-w-0 rounded-[var(--radius-2xl)] bg-[var(--card)] p-6 shadow-[var(--shadow-2)] sm:p-[1.875rem]"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 id={titleId} className="text-xl font-bold">
            {title}
          </h3>
          {period ? (
            <p className="mt-1 text-sm text-[var(--muted-foreground)]">{period}</p>
          ) : null}
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="rounded-full"
            aria-pressed={showTable}
            aria-controls={regionId}
            onClick={() => setShowTable((value) => !value)}
          >
            {showTable ? (
              <ChartColumn aria-hidden="true" className="size-4" />
            ) : (
              <Table2 aria-hidden="true" className="size-4" />
            )}
            {showTable ? "View as chart" : "View as table"}
          </Button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            className="rounded-full"
            onClick={() => downloadCsv(csvName, table.headers, table.rows)}
          >
            <Download aria-hidden="true" className="size-4" />
            Download CSV
            <span className="sr-only"> for {title}</span>
          </Button>
        </div>
      </div>

      <p id={summaryId} className="mt-3 max-w-[68ch] text-[0.95rem] text-[var(--muted-foreground)]">
        {summary}
      </p>

      {legend && legend.length > 1 ? (
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2" aria-label={`Key for ${title}`}>
          {legend.map((entry) => (
            <li key={entry.label} className="flex items-center gap-2 text-sm">
              <span
                aria-hidden="true"
                className="inline-block size-3 shrink-0 rounded-[3px]"
                style={{
                  backgroundColor: `var(${entry.token})`,
                  backgroundImage: entry.pattern
                    ? "repeating-linear-gradient(45deg, rgb(255 255 255 / 0.85) 0 2px, transparent 2px 4px)"
                    : undefined,
                }}
              />
              {entry.label}
            </li>
          ))}
        </ul>
      ) : null}

      <div id={regionId} ref={ref} className="mt-5 min-h-[1px]">
        {showTable ? (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <caption className="sr-only">{title}. {summary}</caption>
              <thead>
                <tr>
                  {table.headers.map((header, index) => (
                    <th
                      key={header}
                      scope="col"
                      className={`border-b border-[var(--border-strong)] px-3 py-2 font-semibold ${
                        index === 0 ? "text-left" : "text-right"
                      }`}
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row) => (
                  <tr key={String(row[0])} className="even:bg-[var(--surface)]">
                    {row.map((cell, index) =>
                      index === 0 ? (
                        <th key={index} scope="row" className="px-3 py-2 text-left font-normal">
                          {cell}
                        </th>
                      ) : (
                        <td key={index} className="px-3 py-2 text-right tabular-nums">
                          {typeof cell === "number" ? cell.toLocaleString("en-KE") : cell}
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          children(width)
        )}
      </div>

      {note ? (
        <figcaption className="mt-4 text-sm text-[var(--muted-foreground)]">{note}</figcaption>
      ) : null}
    </figure>
  );
}
