/** Pure geometry helpers shared by the chart marks. No React, no DOM. */

export interface Point {
  label: string;
  value: number;
}

/** Round an axis maximum up to a readable tick value. */
export function niceMax(max: number): number {
  if (max <= 0) return 1;
  const magnitude = 10 ** Math.floor(Math.log10(max));
  const normalised = max / magnitude;
  const step = normalised <= 1 ? 1 : normalised <= 2 ? 2 : normalised <= 5 ? 5 : 10;
  return step * magnitude;
}

export function ticks(max: number, count = 4): number[] {
  return Array.from({ length: count + 1 }, (_, i) => Math.round((max / count) * i));
}

/** A bar with its data-end rounded and its baseline square. */
export function barPath(x: number, y: number, width: number, height: number, radius = 4): string {
  const r = Math.max(0, Math.min(radius, width / 2, height));
  return [
    `M${x},${y + height}`,
    `L${x},${y + r}`,
    `Q${x},${y} ${x + r},${y}`,
    `L${x + width - r},${y}`,
    `Q${x + width},${y} ${x + width},${y + r}`,
    `L${x + width},${y + height}`,
    "Z",
  ].join(" ");
}

/** Horizontal twin of barPath: rounded at the value end, square at the axis. */
export function hBarPath(x: number, y: number, width: number, height: number, radius = 4): string {
  const r = Math.max(0, Math.min(radius, height / 2, width));
  return [
    `M${x},${y}`,
    `L${x + width - r},${y}`,
    `Q${x + width},${y} ${x + width},${y + r}`,
    `L${x + width},${y + height - r}`,
    `Q${x + width},${y + height} ${x + width - r},${y + height}`,
    `L${x},${y + height}`,
    "Z",
  ].join(" ");
}

/** Show every nth x label so they never collide at narrow widths. */
export function labelStride(count: number, width: number, perLabel = 68): number {
  const fits = Math.max(2, Math.floor(width / perLabel));
  return Math.ceil(count / fits);
}

export const formatNumber = (value: number) => value.toLocaleString("en-KE");
