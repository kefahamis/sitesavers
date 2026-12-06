"use client";

import { useSyncExternalStore } from "react";
import { ArrowUp } from "lucide-react";

import { useReducedMotion } from "@/components/motion/use-reduced-motion";
import { useLocale } from "./locale-provider";

/** Show the button once the visitor is this far down the page. */
const SHOW_AFTER = 600;
const RING = 2 * Math.PI * 22;

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
}

/** Scroll progress in whole percent, or -1 while the button should be hidden. */
function readProgress() {
  if (window.scrollY < SHOW_AFTER) return -1;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return max > 0 ? Math.round((window.scrollY / max) * 100) : 100;
}

const readServerProgress = () => -1;

/**
 * Back to top. A real button, only present once the page has been scrolled,
 * so a keyboard user never tabs onto a control they cannot see. The ring
 * around it fills with scroll progress; it is decoration and hidden from
 * assistive technology.
 *
 * Activating it scrolls to the top (instantly when motion is reduced) and
 * moves focus to the start of the page, so the next Tab begins at the top
 * rather than somewhere in the footer.
 */
export function BackToTop() {
  const { t } = useLocale();
  const reduced = useReducedMotion();
  const progress = useSyncExternalStore(subscribe, readProgress, readServerProgress);

  if (progress < 0) return null;

  function toTop() {
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    document.getElementById("main")?.focus({ preventScroll: true });
  }

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label={t.backToTop}
      className="back-to-top group fixed bottom-24 right-6 z-40 grid size-14 place-items-center rounded-full bg-[var(--card)] shadow-[var(--shadow-2)] animate-in fade-in slide-in-from-bottom-2 duration-[var(--duration-slow)] print:hidden sm:bottom-[6.5rem] sm:right-8 max-md:[html[data-read-aloud=true]_&]:bottom-[13.25rem]"
    >
      <svg aria-hidden="true" viewBox="0 0 48 48" className="back-to-top__ring absolute inset-0 size-full -rotate-90">
        <circle cx="24" cy="24" r="22" className="fill-none stroke-[var(--border)]" strokeWidth="2" />
        <circle
          cx="24"
          cy="24"
          r="22"
          className="fill-none stroke-[var(--highlight)]"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={RING}
          strokeDashoffset={RING * (1 - progress / 100)}
        />
      </svg>
      <span className="back-to-top__icon relative grid size-11 place-items-center rounded-full bg-[var(--highlight)] text-[var(--highlight-ink)] transition-colors duration-[var(--duration-fast)] group-hover:bg-[var(--highlight-hover)]">
        <ArrowUp aria-hidden="true" className="size-5" />
      </span>
    </button>
  );
}
