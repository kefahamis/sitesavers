import type { HTMLAttributes } from "react";
import { Accessibility } from "lucide-react";

/**
 * The network's decorative motif: six people with linked arms, round the
 * accessibility symbol. It echoes the inclusion ring the network uses, drawn in
 * the logo palette. Decoration only — hidden from assistive technology.
 *
 * Each figure is drawn once at the top of a 200×200 field and rotated about the
 * centre; the arms are sized so each hand meets the next figure's.
 *
 * The figures revolve round the still centre as the ring scrolls through view
 * (see "Inclusion ring motion" in globals.css); no motion under reduced motion.
 */

/** Stroke colours per figure, as static class names so Tailwind keeps them. */
const TONES = {
  /** On light pages: the deeper steps of the palette. */
  page: [
    "stroke-[var(--indigo-700)] fill-[var(--indigo-700)]",
    "stroke-[var(--crimson-500)] fill-[var(--crimson-500)]",
    "stroke-[var(--soft-blue)] fill-[var(--soft-blue)]",
    "stroke-[var(--indigo-500)] fill-[var(--indigo-500)]",
    "stroke-[var(--crimson-300)] fill-[var(--crimson-300)]",
    "stroke-[var(--lavender)] fill-[var(--lavender)]",
  ],
  /** On the indigo fields: the lighter steps, so the ring reads on dark. */
  brand: [
    "stroke-[var(--crimson-300)] fill-[var(--crimson-300)]",
    "stroke-[var(--lavender)] fill-[var(--lavender)]",
    "stroke-[var(--soft-blue)] fill-[var(--soft-blue)]",
    "stroke-[var(--crimson-100)] fill-[var(--crimson-100)]",
    "stroke-[var(--indigo-100)] fill-[var(--indigo-100)]",
    "stroke-[var(--indigo-300)] fill-[var(--indigo-300)]",
  ],
} as const;

const CENTRE_TONE = {
  page: "bg-[var(--card)] text-[var(--primary)] ring-[var(--border)]",
  brand: "bg-[var(--brand-foreground)]/10 text-[var(--brand-foreground)] ring-[var(--brand-foreground)]/25",
} as const;

export function InclusionRing({
  tone = "page",
  className = "",
  ...rest
}: { tone?: keyof typeof TONES } & HTMLAttributes<HTMLDivElement>) {
  const colours = TONES[tone];
  return (
    <div aria-hidden="true" className={`inclusion-ring pointer-events-none aspect-square ${className}`} {...rest}>
      <div className="relative size-full">
        <svg viewBox="0 0 200 200" className="inclusion-ring__figures absolute inset-0 size-full overflow-visible">
          {colours.map((colour, index) => (
            <g key={colour} transform={`rotate(${index * 60} 100 100)`} className={colour}>
              <circle cx="100" cy="13" r="13" className="stroke-none" />
              <g fill="none" strokeLinecap="round" strokeLinejoin="round">
                {/* Body, then arms at shoulder height (each hand lands 30° off
                    the figure's axis, where the neighbour's hand lands), then legs. */}
                <path d="M100 30V50" strokeWidth="17" />
                <path d="M64 38Q100 22 136 38" strokeWidth="11" />
                <path d="M100 48L87 70M100 48L113 70" strokeWidth="11" />
              </g>
            </g>
          ))}
        </svg>
        <span
          className={`absolute left-1/2 top-1/2 grid size-[22%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full ring-1 ${CENTRE_TONE[tone]}`}
        >
          <Accessibility className="size-[62%]" strokeWidth={2} />
        </span>
      </div>
    </div>
  );
}
