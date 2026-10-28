/**
 * Reader preferences.
 *
 * These are stored as data attributes on <html> and read by CSS in
 * globals.css, so every preference drives the same design tokens the rest of
 * the site is built from.
 *
 * This is deliberately not an accessibility overlay. An overlay is third-party
 * JavaScript that sits on top of a finished site and tries to patch it at
 * runtime — it leaves the real barriers in the markup and regularly fights the
 * screen reader the visitor already has. This is a first-party control that
 * changes the site's own variables, and nothing here replaces building the
 * page accessibly in the first place.
 */

export type TextSize = "default" | "large" | "larger";
export type Contrast = "default" | "high";
export type Motion = "system" | "reduced";

export interface A11yPrefs {
  textSize: TextSize;
  contrast: Contrast;
  motion: Motion;
  underlineLinks: boolean;
}

export const DEFAULT_PREFS: A11yPrefs = {
  textSize: "default",
  contrast: "default",
  motion: "system",
  underlineLinks: false,
};

const STORAGE_KEY = "kbdn-a11y";

const listeners = new Set<() => void>();
let current: A11yPrefs = DEFAULT_PREFS;
let hydrated = false;

function apply(prefs: A11yPrefs) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.dataset.textSize = prefs.textSize;
  root.dataset.contrast = prefs.contrast;
  root.dataset.motion = prefs.motion;
  root.dataset.underlineLinks = String(prefs.underlineLinks);
}

export function getPrefs(): A11yPrefs {
  if (!hydrated) {
    hydrated = true;
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) current = { ...DEFAULT_PREFS, ...(JSON.parse(stored) as Partial<A11yPrefs>) };
    } catch {
      /* Storage unavailable or corrupt: fall back to the defaults. */
    }
    apply(current);
  }
  return current;
}

export const getServerPrefs = (): A11yPrefs => DEFAULT_PREFS;

export function subscribePrefs(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setPrefs(patch: Partial<A11yPrefs>) {
  current = { ...getPrefs(), ...patch };
  apply(current);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
  } catch {
    /* Not persisted; the choice still applies for this visit. */
  }
  listeners.forEach((listener) => listener());
}

export function resetPrefs() {
  setPrefs(DEFAULT_PREFS);
}

/** True when the visitor asked for less motion, by either route. */
export function motionIsReduced(prefs: A11yPrefs) {
  if (prefs.motion === "reduced") return true;
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
