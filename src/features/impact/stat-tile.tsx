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
    <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] p-5 shadow-[var(--shadow-1)]">
      <p className="text-sm font-medium text-[var(--muted-foreground)]">{indicator.area}</p>
      <p className="mt-3 font-display text-4xl font-bold tabular-nums tracking-tight">
        {indicator.value.toLocaleString("en-KE")}
      </p>
      <h3 className="mt-1 text-base font-semibold">{indicator.label}</h3>
      <p className="mt-2 text-sm text-[var(--muted-foreground)]">{indicator.definition}</p>
      <p className="mt-4 flex items-center gap-1.5 text-sm font-medium">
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
