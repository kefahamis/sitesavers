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
export type LineHeight = "default" | "loose" | "looser";
/** Letter and word spacing together; "wider" meets the WCAG 1.4.12 values. */
export type TextSpacing = "default" | "wide" | "wider";
export type ReadingAid = "off" | "guide" | "mask";
export type Saturation = "default" | "low" | "none";
/** Fixed, contrast-checked reading palettes (WCAG 1.4.8 colour selection). */
export type Palette = "default" | "cream" | "yellow";
/** What the visitor picks: the site's two themes, or one of the palettes. */
export type ColourScheme = "light" | "dark" | "cream" | "yellow";

export interface A11yPrefs {
  textSize: TextSize;
  contrast: Contrast;
  motion: Motion;
  underlineLinks: boolean;
  lineHeight: LineHeight;
  textSpacing: TextSpacing;
  /** Switch every face to Atkinson Hyperlegible. */
  readableFont: boolean;
  /** Left-align all running and centred text. */
  alignLeft: boolean;
  /** A thicker focus outline with a halo that separates it from any surface. */
  strongFocus: boolean;
  bigCursor: boolean;
  readingAid: ReadingAid;
  saturation: Saturation;
  palette: Palette;
  /** Cap running text at about 60 characters a line (WCAG 1.4.8). */
  shortLines: boolean;
  highlightHeadings: boolean;
  /** Hide images marked decorative (empty alt) and background ornament. */
  hideImages: boolean;
  /** Buttons, controls and navigation links at least 44 by 44px (WCAG 2.5.5). */
  largeTargets: boolean;
  /** Show the read-aloud player: the browser's own speech, nothing sent anywhere. */
  readAloud: boolean;
}

/**
 * Every key here is written to <html> as a data attribute of the same name
 * (textSize → data-text-size), by apply() below and by the pre-paint script in
 * the root layout. Adding a preference means adding it here and styling the
 * attribute in globals.css; nothing else has to learn about it.
 */
export const DEFAULT_PREFS: A11yPrefs = {
  textSize: "default",
  contrast: "default",
  motion: "system",
  underlineLinks: false,
  lineHeight: "default",
  textSpacing: "default",
  readableFont: false,
  alignLeft: false,
  strongFocus: false,
  bigCursor: false,
  readingAid: "off",
  saturation: "default",
  palette: "default",
  shortLines: false,
  highlightHeadings: false,
  hideImages: false,
  largeTargets: false,
  readAloud: false,
};

const STORAGE_KEY = "kbdn-a11y";

const listeners = new Set<() => void>();
let current: A11yPrefs = DEFAULT_PREFS;
let hydrated = false;

function apply(prefs: A11yPrefs) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  for (const key of Object.keys(DEFAULT_PREFS) as (keyof A11yPrefs)[]) {
    root.dataset[key] = String(prefs[key]);
  }
}

/**
 * The same loop as apply(), as a string for the inline script that runs
 * before first paint. Only keys from DEFAULT_PREFS are read back from storage.
 */
export const PREFS_PAINT_SCRIPT = `var D=${JSON.stringify(DEFAULT_PREFS)};var p=JSON.parse(localStorage.getItem('${STORAGE_KEY}')||'{}');for(var k in D){r.dataset[k]=String(Object.prototype.hasOwnProperty.call(p,k)?p[k]:D[k]);}`;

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

const THEME_KEY = "kbdn-theme";

function writeTheme(dark: boolean) {
  document.documentElement.classList.toggle("dark", dark);
  try {
    localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
  } catch {
    /* Private browsing: the choice applies but does not persist. */
  }
}

/**
 * Light or dark, from anywhere that offers the switch. A reading palette is
 * built on one of the two themes, so choosing a theme directly also leaves
 * the palette, rather than leaving a half-applied mix.
 */
export function setTheme(dark: boolean) {
  writeTheme(dark);
  if (getPrefs().palette !== "default") setPrefs({ palette: "default" });
}

/**
 * Cream sits on the light theme and yellow-on-black on the dark one. A palette
 * replaces the increased-contrast set, since it is already a complete,
 * contrast-checked set of its own.
 */
export function setColourScheme(scheme: ColourScheme) {
  writeTheme(scheme === "dark" || scheme === "yellow");
  const palette: Palette = scheme === "cream" || scheme === "yellow" ? scheme : "default";
  setPrefs(palette === "default" ? { palette } : { palette, contrast: "default" });
}

/** True when the visitor asked for less motion, by either route. */
export function motionIsReduced(prefs: A11yPrefs) {
  if (prefs.motion === "reduced") return true;
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
