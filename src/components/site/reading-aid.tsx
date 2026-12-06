"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

import { getPrefs, getServerPrefs, subscribePrefs } from "@/lib/a11y-prefs";

/** Band height in root ems, so it grows with the text-size preference. */
const BAND_EM = 3;

/**
 * The reading guide and reading mask from the display preferences.
 *
 * The guide is a tinted band with ruled edges that follows the line being
 * read; the mask dims everything above and below that band. Both follow the
 * pointer, and the focused element when the visitor moves by keyboard, so the
 * aid is not mouse-only. It is purely visual: hidden from assistive
 * technology, and it never takes a pointer event, so nothing under it stops
 * working. It tracks input directly rather than animating, so there is
 * nothing for the reduced-motion setting to switch off.
 */
export function ReadingAid() {
  const { readingAid } = useSyncExternalStore(subscribePrefs, getPrefs, getServerPrefs);
  const bandRef = useRef<HTMLDivElement>(null);
  const aboveRef = useRef<HTMLDivElement>(null);
  const belowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (readingAid === "off") return;

    let centre = window.innerHeight / 2;
    let frame = 0;

    function paint() {
      frame = 0;
      const rootSize = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      const height = rootSize * BAND_EM;
      const top = Math.round(centre - height / 2);

      if (bandRef.current) {
        bandRef.current.style.height = `${height}px`;
        bandRef.current.style.transform = `translateY(${top}px)`;
      }
      if (aboveRef.current) aboveRef.current.style.height = `${Math.max(0, top)}px`;
      if (belowRef.current) belowRef.current.style.top = `${top + height}px`;
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }

    function onPointerMove(event: PointerEvent) {
      centre = event.clientY;
      schedule();
    }

    function onFocusIn(event: FocusEvent) {
      const target = event.target;
      if (!(target instanceof Element) || target.closest("[data-a11y-chrome]")) return;
      const rect = target.getBoundingClientRect();
      centre = rect.top + rect.height / 2;
      schedule();
    }

    paint();
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", schedule);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [readingAid]);

  if (readingAid === "off") return null;

  const mask = readingAid === "mask";

  return (
    <div
      aria-hidden="true"
      data-a11y-chrome=""
      className="reading-aid pointer-events-none fixed inset-0 z-[45] print:hidden"
    >
      {mask ? (
        <div ref={aboveRef} className="reading-aid__above absolute inset-x-0 top-0 bg-[var(--reading-mask)]" />
      ) : null}
      <div
        ref={bandRef}
        className={`reading-aid__band absolute inset-x-0 top-0 ${
          mask ? "" : "border-y-2 border-[var(--reading-guide-edge)] bg-[var(--reading-guide)]"
        }`}
      />
      {mask ? (
        <div ref={belowRef} className="reading-aid__below absolute inset-x-0 bottom-0 bg-[var(--reading-mask)]" />
      ) : null}
    </div>
  );
}
