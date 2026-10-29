"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Tabs as TabsPrimitive } from "radix-ui";

import { useReducedMotion } from "@/components/motion/use-reduced-motion";

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

const initialsOf = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

/**
 * Testimonial slider: an avatar that swings in along a glowing arc, the quote
 * beneath it, and name–role pills to choose between them.
 *
 * Built as tabs, so the pills are a real tablist with arrow-key movement and
 * each quote is a tab panel. It never rotates on its own: a quote changes only
 * when someone picks it. Avatars are monograms, not photographs, because the
 * quotes are samples and a face would imply a real person said them.
 *
 * Motion animates `from` a hidden state, inside gsap.matchMedia, and is skipped
 * entirely under reduced motion — the quote is simply there.
 */
export function TestimonialSlider({
  testimonials,
  label,
  note,
}: {
  testimonials: Testimonial[];
  /** Accessible name for the tablist of people. */
  label: string;
  /** Optional line under the pills, e.g. that the quotes are samples. */
  note?: string;
}) {
  const scope = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState("0");
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline();
        timeline
          .from(`[data-avatar="${active}"]`, {
            rotate: -60,
            opacity: 0,
            duration: 0.7,
            ease: "back.inOut(1.4)",
          })
          .from(
            `[data-quote="${active}"]`,
            { opacity: 0, x: -16, duration: 0.5, ease: "power2.out" },
            0.2,
          );
        return () => timeline.kill();
      });
      return () => media.revert();
    },
    { scope, dependencies: [active, reduced] },
  );

  return (
    <div ref={scope} className="testimonial-slider mx-auto w-full max-w-3xl text-center">
      {/* Avatar arc. Decorative: the person is named in the tab and the quote. */}
      <div aria-hidden="true" className="testimonial-slider__arc relative h-32">
        <div className="pointer-events-none absolute left-1/2 top-0 size-[30rem] -translate-x-1/2 before:absolute before:inset-0 before:-z-10 before:rounded-full before:bg-gradient-to-b before:from-[var(--decor-lavender)]/45 before:via-[var(--decor-lavender)]/10 before:via-25% before:to-transparent before:to-75%">
          <div className="h-32 [mask-image:linear-gradient(0deg,transparent,var(--foreground)_20%,var(--foreground))]">
            {testimonials.map((testimonial, index) =>
              String(index) === active ? (
                <div key={testimonial.name} data-avatar={index} className="absolute inset-0 -z-10 h-full">
                  <span className="testimonial-slider__avatar absolute left-1/2 top-11 grid size-14 -translate-x-1/2 place-items-center rounded-full bg-[var(--primary)] font-display text-lg font-bold text-[var(--primary-foreground)] shadow-[var(--shadow-2)] ring-4 ring-[var(--card)]">
                    {initialsOf(testimonial.name)}
                  </span>
                </div>
              ) : null,
            )}
          </div>
        </div>
      </div>

      <TabsPrimitive.Root value={active} onValueChange={setActive} activationMode="automatic">
        <div className="testimonial-slider__quotes mb-9 min-h-[9rem] sm:min-h-[7.5rem]">
          {testimonials.map((testimonial, index) => (
            <TabsPrimitive.Content
              key={testimonial.name}
              value={String(index)}
              className="testimonial-slider__panel outline-none"
            >
              <figure data-quote={index}>
                <blockquote className="font-title text-2xl font-bold leading-snug text-[var(--primary)] sm:text-[1.75rem]">
                  <p>&ldquo;{testimonial.quote}&rdquo;</p>
                </blockquote>
                <figcaption className="sr-only">
                  {testimonial.name}, {testimonial.role}
                </figcaption>
              </figure>
            </TabsPrimitive.Content>
          ))}
        </div>

        <TabsPrimitive.List aria-label={label} className="testimonial-slider__people -m-1.5 flex flex-wrap justify-center">
          {testimonials.map((testimonial, index) => (
            <TabsPrimitive.Trigger
              key={testimonial.name}
              value={String(index)}
              className="testimonial-slider__person group m-1.5 inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-[var(--card)] px-4 py-2 text-sm font-medium text-[var(--primary)] shadow-[var(--shadow-1)] transition-colors duration-[var(--duration-fast)] hover:bg-[var(--surface-sunken)] data-[state=active]:bg-[var(--primary)] data-[state=active]:text-[var(--primary-foreground)]"
            >
              <span className="font-semibold">{testimonial.name}</span>
              <span aria-hidden="true" className="text-[var(--highlight-text)] group-data-[state=active]:text-[var(--highlight-on-brand)]">
                –
              </span>
              <span>{testimonial.role}</span>
            </TabsPrimitive.Trigger>
          ))}
        </TabsPrimitive.List>
      </TabsPrimitive.Root>

      {note ? <p className="testimonial-slider__note mt-6 text-sm text-[var(--muted-foreground)]">{note}</p> : null}
    </div>
  );
}
