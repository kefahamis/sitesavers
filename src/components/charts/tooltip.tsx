"use client";

import type { ReactNode } from "react";

/**
 * Hover tooltip. Pointer-driven only: the keyboard and screen-reader route to
 * the same numbers is the table view, which is always one button away, so no
 * information lives solely in a hover state.
 */
export function ChartTooltip({
  x,
  y,
  containerWidth,
  children,
}: {
  x: number;
  y: number;
  containerWidth: number;
  children: ReactNode;
}) {
  const clamped = Math.min(Math.max(x, 80), Math.max(containerWidth - 80, 80));

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--popover)] px-3 py-2 text-sm shadow-[var(--shadow-2)]"
      style={{ left: clamped, top: Math.max(y - 10, 0) }}
    >
      {children}
    </div>
  );
}
