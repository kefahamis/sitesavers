import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";

import type { HeadlineIndicator } from "@/data/indicators";

/**
 * A headline figure. Direction is carried by an arrow, a word and a number —
 * never by the colour alone.
 */
export function StatTile({ indicator }: { indicator: HeadlineIndicator }) {
  const change = indicator.value - indicator.previousValue;
  const direction = change > 0 ? "up" : change < 0 ? "down" : "unchanged";
  const Icon = change > 0 ? ArrowUpRight : change < 0 ? ArrowDownRight : ArrowRight;

  return (
    <div className="stat-tile flex h-full flex-col rounded-[var(--radius-2xl)] border-t-[3px] border-[var(--highlight)] bg-[var(--card)] p-7 shadow-[var(--shadow-2)]">
      <p className="text-sm font-semibold uppercase tracking-wide text-[var(--highlight-text)]">{indicator.area}</p>
      <p className="mt-3 font-display text-5xl font-bold tabular-nums leading-none tracking-tight text-[var(--primary)]">
        {indicator.value.toLocaleString("en-KE")}
      </p>
      <h3 className="mt-3 text-lg font-bold">{indicator.label}</h3>
      <p className="mt-2 flex-1 text-sm text-[var(--muted-foreground)]">{indicator.definition}</p>
      <p className="mt-5 flex items-center gap-1.5 rounded-full bg-[var(--surface)] px-3.5 py-1.5 text-sm font-semibold">
        <Icon aria-hidden="true" className="size-4 shrink-0" />
        <span>
          {direction === "unchanged"
            ? "Unchanged on the previous period"
            : `${direction === "up" ? "Up" : "Down"} ${Math.abs(change).toLocaleString("en-KE")} on the previous period`}
        </span>
      </p>
    </div>
  );
}
