"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

import { useReducedMotion } from "./use-reduced-motion";

import type { MemberLogo } from "@/data/media";

/**
 * A continuous logo rail.
 *
 * The list is the real content; the movement is decoration. It stops on hover
 * and on keyboard focus, and under reduced motion it never moves at all — it
 * simply becomes a scrollable row, which is still fully readable.
 *
 * It moves for longer than five seconds beside other content, so WCAG 2.2.2
 * needs a pause control that works for everyone, touch included: hover and
 * focus are not enough. The button below stops it until the visitor plays it
 * again, and hover or focus never restart a rail the visitor stopped.
 */
export function LogoMarquee({ logos }: { logos: MemberLogo[] }) {
  const scope = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const tween = useRef<gsap.core.Tween | null>(null);

  const reduced = useReducedMotion();
  const [stopped, setStopped] = useState(false);
  const stoppedRef = useRef(false);

  useGSAP(
    () => {
      if (reduced) return;

      {
        if (!track.current) return;
        const distance = track.current.scrollWidth / 2;

        tween.current = gsap.to(track.current, {
          x: -distance,
          duration: logos.length * 2.6,
          ease: "none",
          repeat: -1,
          // A rail the visitor stopped stays stopped if the timeline is rebuilt.
          paused: stoppedRef.current,
          modifiers: { x: gsap.utils.unitize((x) => parseFloat(x) % distance) },
        });

        return () => {
          tween.current?.kill();
          tween.current = null;
        };
      }
    },
    { scope, dependencies: [reduced] },
  );

  const pause = () => tween.current?.pause();
  const play = () => {
    if (!stoppedRef.current) tween.current?.play();
  };

  function toggleStopped() {
    const next = !stoppedRef.current;
    stoppedRef.current = next;
    setStopped(next);
    if (next) tween.current?.pause();
    else tween.current?.play();
  }

  return (
    <>
    {reduced ? null : (
      <div className="logo-marquee__controls mb-3 flex justify-end">
        <button
          type="button"
          onClick={toggleStopped}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--card)] px-4 text-sm font-semibold text-[var(--foreground)] transition-shadow duration-[var(--duration-fast)] hover:shadow-[var(--shadow-1)]"
        >
          {stopped ? (
            <Play aria-hidden="true" className="size-4" strokeWidth={2.5} />
          ) : (
            <Pause aria-hidden="true" className="size-4" strokeWidth={2.5} />
          )}
          {stopped ? "Play the member logos" : "Pause the member logos"}
        </button>
      </div>
    )}
    <div
      ref={scope}
      // No visible scrollbar either way. While the rail moves it is simply
      // clipped; under reduced motion it stays scrollable (swipe, trackpad,
      // keyboard) so every logo can still be reached, with the bar hidden.
      className={`relative ${reduced ? "no-scrollbar overflow-x-auto overflow-y-hidden" : "overflow-hidden"}`}
      onMouseEnter={pause}
      onMouseLeave={play}
      onFocusCapture={pause}
      onBlurCapture={play}
    >
      <ul ref={track} className="flex w-max items-center gap-10 py-2">
        {[...logos, ...logos].map((logo, index) => (
          <li
            key={`${logo.name}-${index}`}
            /* The duplicate half is a visual loop only, so it is hidden from
               assistive technology rather than read out twice. */
            aria-hidden={index >= logos.length ? "true" : undefined}
            className="shrink-0"
          >
            <Image
              src={logo.src}
              alt={index >= logos.length ? "" : logo.name}
              width={160}
              height={64}
              className="h-14 w-auto max-w-[9rem] object-contain opacity-90 transition-opacity duration-[var(--duration-base)] hover:opacity-100 dark:bg-white/90 dark:rounded-[var(--radius-sm)] dark:p-1.5"
            />
          </li>
        ))}
      </ul>
    </div>
    </>
  );
}
