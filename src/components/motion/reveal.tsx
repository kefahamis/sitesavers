"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Scroll-triggered reveal.
 *
 * Two rules keep this honest:
 *  1. It animates `from` a hidden state rather than `to` one, so if JavaScript
 *     never runs the content is simply there. Nothing is hidden by CSS.
 *  2. Under `prefers-reduced-motion` the timeline is never built at all.
 */
export function Reveal({
  children,
  as: Tag = "div",
  delay = 0,
  stagger = 0.08,
  y = 24,
  selector,
  className,
}: {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  stagger?: number;
  y?: number;
  /** Animate these descendants in sequence instead of the container itself. */
  selector?: string;
  className?: string;
}) {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const targets = selector ? gsap.utils.toArray<HTMLElement>(selector, scope.current) : [scope.current];
        if (!targets.length) return;

        gsap.from(targets, {
          opacity: 0,
          y,
          duration: 0.6,
          ease: "power2.out",
          delay,
          stagger,
          scrollTrigger: {
            trigger: scope.current,
            start: "top 85%",
            once: true,
          },
        });
      });

      return () => media.revert();
    },
    { scope },
  );

  return (
    <Tag ref={scope} className={className}>
      {children}
    </Tag>
  );
}
