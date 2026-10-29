"use client";

import {
  useCallback,
  useEffect,
  useId,
  useState,
  type ReactNode,
} from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { useReducedMotion } from "./use-reduced-motion";

/**
 * A carousel built on native horizontal scrolling with snap points.
 *
 * Nothing moves on its own, so there is nothing to pause. Every slide stays in
 * the document and in the tab order: tabbing to a link inside an off-screen
 * slide scrolls it into view, and without JavaScript the track is simply a
 * scrollable row. The controls only move the scroll position.
 */
export function useCarousel() {
  // A callback ref held in state, so the effect below re-runs once the track
  // mounts and the returned object carries no ref for render to read.
  const [element, setTrack] = useState<HTMLUListElement | null>(null);
  const id = useId();
  const reduced = useReducedMotion();
  // `measured` stays false until the track has been measured in the browser, so
  // the server render and the first client render agree (no hydration mismatch).
  const [state, setState] = useState({ page: 0, pages: 1, measured: false });

  const measure = useCallback(() => {
    if (!element) return null;
    const items = Array.from(element.children) as HTMLElement[];
    if (!items.length) return null;
    const width = items[0].getBoundingClientRect().width;
    const gap = items.length > 1 ? items[1].offsetLeft - items[0].offsetLeft - width : 0;
    const perView = Math.max(1, Math.round((element.clientWidth + gap) / (width + gap)));
    const pages = Math.max(1, Math.ceil(items.length / perView));
    return { element, items, step: width + gap, perView, pages };
  }, [element]);

  const update = useCallback(() => {
    const m = measure();
    if (!m) return;
    const atEnd = m.element.scrollLeft + m.element.clientWidth >= m.element.scrollWidth - 4;
    const page = atEnd ? m.pages - 1 : Math.min(m.pages - 1, Math.round(m.element.scrollLeft / m.step / m.perView));
    setState((previous) =>
      previous.measured && previous.page === page && previous.pages === m.pages
        ? previous
        : { page, pages: m.pages, measured: true },
    );
  }, [measure]);

  useEffect(() => {
    if (!element) return;
    const frame = requestAnimationFrame(update);
    const observer = new ResizeObserver(update);
    observer.observe(element);
    element.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      element.removeEventListener("scroll", update);
    };
  }, [element, update]);

  const go = useCallback(
    (page: number) => {
      const m = measure();
      if (!m) return;
      const target = Math.max(0, Math.min(m.pages - 1, page));
      const item = m.items[Math.min(target * m.perView, m.items.length - 1)];
      m.element.scrollTo({ left: item.offsetLeft - m.items[0].offsetLeft, behavior: reduced ? "auto" : "smooth" });
    },
    [measure, reduced],
  );

  return {
    setTrack,
    trackId: `carousel-${id}`,
    page: state.page,
    measured: state.measured,
    pages: state.pages,
    go,
    prev: () => go(state.page - 1),
    next: () => go(state.page + 1),
  };
}

export type CarouselState = ReturnType<typeof useCarousel>;

export function CarouselTrack({
  carousel,
  label,
  className = "",
  children,
}: {
  carousel: CarouselState;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const { setTrack, trackId } = carousel;
  return (
    <ul
      ref={setTrack}
      id={trackId}
      aria-label={label}
      className={`carousel__track no-scrollbar relative flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain ${className}`}
    >
      {children}
    </ul>
  );
}

/** Page dots. Each is a real button with a name; the current one says so. */
export function CarouselDots({
  carousel,
  label,
  tone = "page",
  className = "",
}: {
  carousel: CarouselState;
  label: string;
  tone?: "page" | "brand";
  className?: string;
}) {
  if (carousel.pages < 2) return null;
  const idle = tone === "brand" ? "bg-[var(--brand-foreground)]/50" : "bg-[var(--border-strong)]/50";
  return (
    <div className={`carousel__dots flex items-center justify-center gap-1 ${className}`}>
      {Array.from({ length: carousel.pages }, (_, index) => {
        const current = index === carousel.page;
        return (
          <button
            key={index}
            type="button"
            aria-controls={carousel.trackId}
            aria-current={current ? "true" : undefined}
            aria-label={`${label} ${index + 1} of ${carousel.pages}`}
            onClick={() => carousel.go(index)}
            className="carousel__dot grid size-8 place-items-center rounded-full"
          >
            <span
              aria-hidden="true"
              className={`grid place-items-center rounded-full transition-all duration-[var(--duration-base)] ${
                current ? "size-6 border border-[var(--highlight)]" : "size-6"
              }`}
            >
              <span className={`block rounded-full ${current ? "size-2.5 bg-[var(--highlight)]" : `size-2 ${idle}`}`} />
            </span>
          </button>
        );
      })}
    </div>
  );
}

/** Previous and next, as round outlined buttons. */
export function CarouselArrows({
  carousel,
  label,
  tone = "page",
  className = "",
}: {
  carousel: CarouselState;
  label: string;
  tone?: "page" | "brand";
  className?: string;
}) {
  const colours =
    tone === "brand"
      ? "border-[var(--brand-foreground)]/70 text-[var(--brand-foreground)] hover:border-[var(--highlight)] hover:bg-[var(--highlight)] hover:text-[var(--highlight-ink)]"
      : "border-[var(--border-strong)] text-[var(--foreground)] hover:border-[var(--highlight)] hover:bg-[var(--highlight)] hover:text-[var(--highlight-ink)]";
  const button = `grid size-14 place-items-center rounded-full border-2 transition-colors duration-[var(--duration-fast)] disabled:opacity-40 ${colours}`;
  return (
    <div className={`carousel__arrows flex items-center gap-3 ${className}`}>
      <button
        type="button"
        aria-controls={carousel.trackId}
        aria-label={`Previous ${label}`}
        disabled={carousel.measured && carousel.page === 0}
        onClick={carousel.prev}
        className={button}
      >
        <ArrowLeft aria-hidden="true" className="size-5" />
      </button>
      <button
        type="button"
        aria-controls={carousel.trackId}
        aria-label={`Next ${label}`}
        disabled={carousel.measured && carousel.page >= carousel.pages - 1}
        onClick={carousel.next}
        className={button}
      >
        <ArrowRight aria-hidden="true" className="size-5" />
      </button>
    </div>
  );
}
