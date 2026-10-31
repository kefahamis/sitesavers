"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { Accessibility, RotateCcw, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  getPrefs,
  getServerPrefs,
  resetPrefs,
  setPrefs,
  subscribePrefs,
  type TextSize,
} from "@/lib/a11y-prefs";
import { useLocale } from "./locale-provider";

const THEME_KEY = "kbdn-theme";

function subscribeToTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

/** A labelled on/off control. A real checkbox, so it behaves like one. */
function Toggle({
  id,
  label,
  checked,
  onChange,
}: {
  id: string;
  label: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-2.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        type="checkbox"
        role="switch"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 transition-colors duration-[var(--duration-fast)] peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--focus)] ${
          checked
            ? "border-[var(--primary)] bg-[var(--primary)]"
            : "border-[var(--border-strong)] bg-transparent"
        }`}
      >
        <span
          className={`absolute top-[2px] size-4 rounded-full transition-[left] duration-[var(--duration-fast)] ${
            checked ? "left-[22px] bg-[var(--primary-foreground)]" : "left-[2px] bg-[var(--border-strong)]"
          }`}
        />
      </span>
    </div>
  );
}

export function AccessibilityPanel() {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  const prefs = useSyncExternalStore(subscribePrefs, getPrefs, getServerPrefs);
  const isDark = useSyncExternalStore(
    subscribeToTheme,
    () => document.documentElement.classList.contains("dark"),
    () => false,
  );

  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const titleId = useId();

  // Escape closes, and focus goes back to the control that opened it rather
  // than being dropped at the top of the document.
  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    function onPointerDown(event: PointerEvent) {
      const target = event.target as Node;
      if (!panelRef.current?.contains(target) && !triggerRef.current?.contains(target)) {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  function toggleTheme(next: boolean) {
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem(THEME_KEY, next ? "dark" : "light");
    } catch {
      /* Private browsing: the choice applies but does not persist. */
    }
  }

  const sizes: { value: TextSize; label: string }[] = [
    { value: "default", label: t.a11y.textDefault },
    { value: "large", label: t.a11y.textLarge },
    { value: "larger", label: t.a11y.textLarger },
  ];

  return (
    <div className="fixed bottom-24 right-0 z-50 print:hidden lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="flex size-12 items-center justify-center rounded-l-[var(--radius)] border-2 border-r-0 border-[var(--primary-foreground)] bg-[var(--primary)] text-[var(--primary-foreground)] shadow-[var(--shadow-2)] transition-colors duration-[var(--duration-fast)] hover:bg-[var(--primary-hover)]"
      >
        <Accessibility aria-hidden="true" className="size-6" />
        <span className="sr-only">{open ? t.a11y.close : t.a11y.open}</span>
      </button>

      {open ? (
        <div
          ref={panelRef}
          id={panelId}
          role="dialog"
          aria-labelledby={titleId}
          className="absolute bottom-0 right-0 max-h-[calc(100dvh-7rem)] w-[min(20rem,calc(100vw-2rem))] overflow-y-auto lg:bottom-auto lg:top-1/2 lg:max-h-[85vh] lg:-translate-y-1/2 rounded-l-[var(--radius-lg)] border border-r-0 border-[var(--border-strong)] bg-[var(--card)] p-5 shadow-[var(--shadow-2)]"
        >
          <div className="flex items-start justify-between gap-3">
            <h2 id={titleId} className="text-base font-semibold">
              {t.a11y.title}
            </h2>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                triggerRef.current?.focus();
              }}
              className="-mr-1 -mt-1 inline-flex size-9 items-center justify-center rounded-[var(--radius-sm)] hover:bg-[var(--surface)]"
            >
              <X aria-hidden="true" className="size-4" />
              <span className="sr-only">{t.a11y.close}</span>
            </button>
          </div>

          <p className="mt-1 text-xs text-[var(--muted-foreground)]">{t.a11y.intro}</p>

          <fieldset className="mt-4 border-t border-[var(--border)] pt-4">
            <legend className="sr-only">{t.a11y.textSize}</legend>
            <p aria-hidden="true" className="text-sm font-medium">
              {t.a11y.textSize}
            </p>
            <div className="mt-2 grid grid-cols-3 gap-1 rounded-[var(--radius-sm)] border border-[var(--border-strong)] p-1">
              {sizes.map((size) => (
                <label
                  key={size.value}
                  className={`cursor-pointer rounded-[4px] px-2 py-2 text-center text-xs font-medium transition-colors duration-[var(--duration-fast)] has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--focus)] ${
                    prefs.textSize === size.value
                      ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                      : "hover:bg-[var(--surface)]"
                  }`}
                >
                  <input
                    type="radio"
                    name="text-size"
                    value={size.value}
                    checked={prefs.textSize === size.value}
                    onChange={() => setPrefs({ textSize: size.value })}
                    className="sr-only"
                  />
                  {size.label}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-2 divide-y divide-[var(--border)] border-t border-[var(--border)] pt-1">
            <Toggle
              id="pref-contrast"
              label={t.a11y.contrast}
              checked={prefs.contrast === "high"}
              onChange={(next) => setPrefs({ contrast: next ? "high" : "default" })}
            />
            <Toggle
              id="pref-motion"
              label={t.a11y.motion}
              checked={prefs.motion === "reduced"}
              onChange={(next) => setPrefs({ motion: next ? "reduced" : "system" })}
            />
            <Toggle
              id="pref-underline"
              label={t.a11y.underline}
              checked={prefs.underlineLinks}
              onChange={(next) => setPrefs({ underlineLinks: next })}
            />
            <Toggle id="pref-theme" label={t.a11y.theme} checked={isDark} onChange={toggleTheme} />
          </div>

          <div className="mt-4 flex flex-col gap-2 border-t border-[var(--border)] pt-4">
            <Button type="button" variant="outline" size="sm" onClick={resetPrefs}>
              <RotateCcw aria-hidden="true" className="size-4" />
              {t.a11y.reset}
            </Button>
            <Link
              href="/accessibility"
              onClick={() => setOpen(false)}
              className="text-sm font-medium text-[var(--primary)] underline underline-offset-4"
            >
              {t.a11y.statement}
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  );
}
