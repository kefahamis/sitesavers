"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { useReducedMotion } from "./use-reduced-motion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Counts up to a figure when it scrolls into view.
 *
 * The final value is what renders on the server and what a screen reader is
 * given, so the number is never missing or mid-count for anyone who does not
 * see the animation. Counting is skipped entirely under reduced motion.
 */
export function CountUp({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) {
        setDisplay(value);
        return;
      }

      {
        // A backgrounded tab throttles requestAnimationFrame, which can leave a
        // started count sitting at zero — a figure that reads 0 is wrong, not
        // merely unanimated. So don't start one unless the page is visible, and
        // snap to the exact value when it finishes.
        if (document.visibilityState !== "visible") return;

        const counter = { current: 0 };
        const tween = gsap.to(counter, {
          current: value,
          duration: 1.4,
          ease: "power2.out",
          onUpdate: () => setDisplay(Math.round(counter.current)),
          onComplete: () => setDisplay(value),
          scrollTrigger: { trigger: ref.current, start: "top 95%", once: true },
        });

        return () => {
          tween.kill();
          setDisplay(value);
        };
      }
    },
    { scope: ref, dependencies: [value, reduced] },
  );

  return (
    <span ref={ref} className={className}>
      <span aria-hidden="true">{display.toLocaleString("en-KE")}</span>
      <span className="sr-only">{value.toLocaleString("en-KE")}</span>
    </span>
  );
}
