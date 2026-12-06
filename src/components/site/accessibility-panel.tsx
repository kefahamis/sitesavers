"use client";

import Link from "next/link";
import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import {
  AlignLeft,
  AudioLines,
  BookA,
  BookOpenText,
  CaseSensitive,
  Check,
  ChevronDown,
  CirclePause,
  Contrast,
  Droplets,
  Feather,
  FileText,
  Focus,
  Hand,
  ImageOff,
  Keyboard,
  Link2,
  ListTree,
  Map as MapIcon,
  Palette,
  Pointer,
  RotateCcw,
  Smile,
  SquareDashedMousePointer,
  Volume2,
  WrapText,
  X,
  ZoomIn,
  type LucideIcon,
} from "lucide-react";

import {
  DEFAULT_PREFS,
  getPrefs,
  getServerPrefs,
  resetPrefs,
  setColourScheme,
  setPrefs,
  subscribePrefs,
  type A11yPrefs,
  type ColourScheme,
  type LineHeight,
  type ReadingAid as ReadingAidMode,
  type Saturation,
  type TextSize,
  type TextSpacing,
} from "@/lib/a11y-prefs";
import { LOCALES, type Locale } from "@/lib/i18n";
import {
  HeadingMarkIcon,
  LetterSpacingIcon,
  LineSpacingIcon,
  ReadingGuideIcon,
  TextSizeIcon,
  UniversalAccessIcon,
} from "./a11y-icons";
import { useLocale } from "./locale-provider";
import { ReadAloud } from "./read-aloud";
import { ReadingAid } from "./reading-aid";

gsap.registerPlugin(useGSAP);

type Glyph = LucideIcon | ((props: { className?: string; strokeWidth?: number }) => ReactNode);

function subscribeToTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

/** How many preferences differ from their defaults (the theme is not counted). */
function countChanged(prefs: A11yPrefs) {
  return (Object.keys(DEFAULT_PREFS) as (keyof A11yPrefs)[]).filter(
    (key) => prefs[key] !== DEFAULT_PREFS[key],
  ).length;
}

const focusWithin =
  "has-[:focus-visible]:outline has-[:focus-visible]:outline-[length:var(--focus-width)] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--focus)]";

const tileBase =
  "a11y-panel__tile group relative flex min-h-[6.25rem] w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-[var(--radius-tile)] px-2 pb-3 pt-4 text-center transition-[background-color,color,box-shadow,transform] duration-[var(--duration-base)] ease-[var(--ease)] active:scale-[0.98]";

const tileOff =
  "bg-[var(--card)] text-[var(--foreground)] shadow-[0_1px_2px_rgb(0_0_0/0.06)] ring-1 ring-[var(--border)] hover:shadow-[var(--shadow-1)] hover:ring-[var(--border-strong)]";

/* In yellow on black, brand-deep is black too, so solid surfaces swap to the
   palette's yellow fill with black ink. */
const solid =
  "a11y-panel__solid [html[data-palette=yellow]_&]:[--brand-deep:var(--highlight)] [html[data-palette=yellow]_&]:[--brand-foreground:var(--highlight-ink)]";

const tileOn = `${solid} bg-[var(--brand-deep)] text-[var(--brand-foreground)] shadow-[var(--shadow-1)] ring-1 ring-[var(--brand-deep)]`;

/** The tick in the corner of an active tile. State is also in the words and the control's role. */
function ActiveMark({ on }: { on: boolean }) {
  if (!on) return null;
  return (
    <span
      aria-hidden="true"
      className="absolute right-2 top-2 grid size-5 place-items-center rounded-full bg-[var(--brand-foreground)] text-[var(--brand-deep)]"
    >
      <Check className="size-3" strokeWidth={3.25} />
    </span>
  );
}

/**
 * An on/off preference. Underneath it is a real checkbox with the switch role,
 * so it is announced and operated as one. On is shown by the fill, a tick and
 * the switch state, never by colour alone.
 */
function ToggleTile({
  id,
  icon: Icon,
  label,
  hint,
  checked,
  onChange,
}: {
  id: string;
  icon: Glyph;
  label: string;
  hint?: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <label htmlFor={id} className={`${tileBase} ${focusWithin} ${checked ? tileOn : tileOff}`}>
      <input
        id={id}
        type="checkbox"
        role="switch"
        checked={checked}
        aria-describedby={hint ? `${id}-hint` : undefined}
        onChange={(event) => onChange(event.target.checked)}
        className="sr-only"
      />
      <ActiveMark on={checked} />
      <Icon className="size-7" strokeWidth={1.75} />
      <span className="text-[0.8125rem] font-semibold leading-tight">{label}</span>
      {hint ? (
        <span id={`${id}-hint`} className="sr-only">
          {hint}
        </span>
      ) : null}
    </label>
  );
}

/**
 * A preference with levels. Each press steps to the next level and wraps back
 * to the default, as in the reference design. The bars show which level is
 * set, the level is part of the button's name, and the change is announced
 * through the panel's status region.
 */
function StepTile<T extends string>({
  icon: Icon,
  label,
  hint,
  value,
  options,
  onChange,
  announce,
}: {
  icon: Glyph;
  label: string;
  hint?: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (next: T) => void;
  announce: (message: string) => void;
}) {
  const hintId = useId();
  const index = Math.max(0, options.findIndex((option) => option.value === value));
  const on = index > 0;
  const steps = options.length - 1;

  function next() {
    const following = options[(index + 1) % options.length];
    onChange(following.value);
    announce(`${label}: ${following.label}`);
  }

  return (
    <button
      type="button"
      onClick={next}
      aria-describedby={hint ? hintId : undefined}
      className={`${tileBase} ${on ? tileOn : tileOff}`}
    >
      <ActiveMark on={on} />
      <Icon className="size-7" strokeWidth={1.75} />
      <span className="text-[0.8125rem] font-semibold leading-tight">
        {label}
        <span className={`block text-[0.6875rem] font-medium ${on ? "opacity-90" : "text-[var(--muted-foreground)]"}`}>
          <span className="sr-only">, </span>
          {options[index].label}
        </span>
      </span>
      <span aria-hidden="true" className="mt-0.5 flex w-full max-w-24 gap-1">
        {Array.from({ length: steps }, (_, step) => (
          <span
            key={step}
            className={`h-1 flex-1 rounded-full ${
              step < index
                ? on
                  ? "bg-[var(--brand-foreground)]"
                  : "bg-[var(--brand-deep)]"
                : on
                  ? "bg-[var(--a11y-on-brand-line)]"
                  : "bg-[var(--border)]"
            }`}
          />
        ))}
      </span>
      {hint ? (
        <span id={hintId} className="sr-only">
          {hint}
        </span>
      ) : null}
    </button>
  );
}

/** A link styled as a tile, for destinations rather than settings. */
function LinkTile({ href, icon: Icon, label, onNavigate }: { href: string; icon: Glyph; label: string; onNavigate: () => void }) {
  return (
    <Link href={href} onClick={onNavigate} className={`${tileBase} ${tileOff}`}>
      <Icon className="size-7" strokeWidth={1.75} />
      <span className="text-[0.8125rem] font-semibold leading-tight underline underline-offset-4">{label}</span>
    </Link>
  );
}

/** A labelled group of tiles. The label is a real heading so screen-reader users can skim. */
function Group({ title, children }: { title: string; children: ReactNode }) {
  const headingId = useId();
  return (
    <section aria-labelledby={headingId} className="a11y-panel__section">
      <h3
        id={headingId}
        className="mb-2 px-0.5 text-[0.6875rem] font-bold uppercase tracking-[0.08em] text-[var(--muted-foreground)]"
      >
        {title}
      </h3>
      <div className="grid grid-cols-2 gap-2.5">{children}</div>
    </section>
  );
}

/**
 * "Jump to a section": the page's main headings, read from the page each time
 * it is opened. Choosing one closes the panel and moves focus to the heading.
 */
function JumpList({ label, empty, onJump }: { label: string; empty: string; onJump: (heading: HTMLElement) => void }) {
  const [headings, setHeadings] = useState<{ text: string; element: HTMLElement }[]>([]);

  function readHeadings(event: React.SyntheticEvent<HTMLDetailsElement>) {
    if (!event.currentTarget.open) return;
    const found = Array.from(document.querySelectorAll<HTMLElement>("main h2"))
      .filter((element) => element.offsetParent !== null && element.textContent?.trim())
      .map((element) => ({ text: element.textContent!.replace(/\s+/g, " ").trim(), element }));
    setHeadings(found);
  }

  return (
    <details
      onToggle={readHeadings}
      className="a11y-panel__jump group col-span-2 rounded-[var(--radius-tile)] bg-[var(--card)] shadow-[0_1px_2px_rgb(0_0_0/0.06)] ring-1 ring-[var(--border)]"
    >
      <summary className="flex min-h-12 cursor-pointer list-none items-center gap-3 px-3.5 py-2 text-[0.8125rem] font-semibold [&::-webkit-details-marker]:hidden">
        <ListTree aria-hidden="true" className="size-5" strokeWidth={1.75} />
        <span className="flex-1">{label}</span>
        <ChevronDown
          aria-hidden="true"
          className="size-4 transition-transform duration-[var(--duration-base)] ease-[var(--ease)] group-open:rotate-180"
        />
      </summary>
      <div className="border-t border-[var(--border)] p-1.5">
        {headings.length ? (
          <ol className="max-h-56 overflow-y-auto">
            {headings.map((heading, index) => (
              <li key={`${index}-${heading.text}`}>
                <button
                  type="button"
                  onClick={() => onJump(heading.element)}
                  className="flex min-h-10 w-full items-center gap-2.5 rounded-[var(--radius-sm)] px-2 py-1.5 text-left text-xs font-medium hover:bg-[var(--surface)]"
                >
                  <span
                    aria-hidden="true"
                    className="grid size-5 shrink-0 place-items-center rounded-full bg-[var(--surface)] text-[0.625rem] font-bold text-[var(--brand-text)]"
                  >
                    {index + 1}
                  </span>
                  {heading.text}
                </button>
              </li>
            ))}
          </ol>
        ) : (
          <p className="px-2 py-2 text-xs text-[var(--muted-foreground)]">{empty}</p>
        )}
      </div>
    </details>
  );
}

/* ---------------------------------------------------------------------------
   Profiles: named by what they do, never by a condition.
--------------------------------------------------------------------------- */

type ProfileKey = "reading" | "listen" | "clearer" | "calm" | "pointer";

const PROFILES: { key: ProfileKey; icon: Glyph; patch: Partial<A11yPrefs> }[] = [
  {
    key: "reading",
    icon: BookOpenText,
    patch: { readableFont: true, lineHeight: "loose", textSpacing: "wide", shortLines: true, alignLeft: true },
  },
  { key: "listen", icon: AudioLines, patch: { readAloud: true, readingAid: "guide", highlightHeadings: true } },
  { key: "clearer", icon: ZoomIn, patch: { textSize: "larger", contrast: "high", palette: "default", strongFocus: true } },
  { key: "calm", icon: Feather, patch: { motion: "reduced", saturation: "low", hideImages: true } },
  { key: "pointer", icon: Keyboard, patch: { strongFocus: true, largeTargets: true, bigCursor: true } },
];

function profileIsOn(prefs: A11yPrefs, patch: Partial<A11yPrefs>) {
  return (Object.keys(patch) as (keyof A11yPrefs)[]).every((key) => prefs[key] === patch[key]);
}

/** Turning a profile off returns only its own settings to their defaults. */
function profileOff(patch: Partial<A11yPrefs>) {
  const reset: Partial<A11yPrefs> = {};
  for (const key of Object.keys(patch) as (keyof A11yPrefs)[]) {
    Object.assign(reset, { [key]: DEFAULT_PREFS[key] });
  }
  return reset;
}

/* ---------------------------------------------------------------------------
   Panel
--------------------------------------------------------------------------- */

type Tab = "adjust" | "profiles";

export function AccessibilityPanel() {
  const { t, locale, setLocale } = useLocale();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<Tab>("adjust");
  const [message, setMessage] = useState("");
  const prefs = useSyncExternalStore(subscribePrefs, getPrefs, getServerPrefs);
  const isDark = useSyncExternalStore(
    subscribeToTheme,
    () => document.documentElement.classList.contains("dark"),
    () => false,
  );

  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const tabRefs = useRef<Record<Tab, HTMLButtonElement | null>>({ adjust: null, profiles: null });
  const panelId = useId();
  const titleId = useId();
  const languageId = useId();
  const tabsId = useId();
  const changed = countChanged(prefs);

  // Opening moves focus to the panel's title, so a screen reader announces
  // the panel and Tab continues from inside it.
  useEffect(() => {
    if (open) titleRef.current?.focus();
  }, [open]);

  // Escape closes, and focus goes back to the control that opened it.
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

  // Entrance: the panel rises from the button, then its groups settle in
  // sequence. Animated from a hidden state, so with motion reduced either way
  // the panel is simply there.
  useGSAP(
    () => {
      if (!open || !panelRef.current) return;
      const panel = panelRef.current;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (getPrefs().motion === "reduced") return;
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .from(panel, { opacity: 0, y: 16, scale: 0.98, transformOrigin: "bottom right", duration: 0.3 })
          .from(
            panel.querySelectorAll(".a11y-panel__section"),
            { opacity: 0, y: 8, duration: 0.24, stagger: 0.04 },
            "-=0.14",
          );
      });
      return () => mm.revert();
    },
    { dependencies: [open] },
  );

  const scheme: ColourScheme = prefs.palette !== "default" ? prefs.palette : isDark ? "dark" : "light";

  function jumpTo(heading: HTMLElement) {
    setOpen(false);
    if (!heading.hasAttribute("tabindex")) heading.setAttribute("tabindex", "-1");
    heading.focus();
  }

  function close() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  function announce(text: string) {
    setMessage(text);
  }

  // Tabs follow the ARIA tabs pattern: arrow keys, Home and End move between them.
  function onTabKey(event: ReactKeyboardEvent<HTMLButtonElement>) {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const nextTab: Tab =
      event.key === "Home" ? "adjust" : event.key === "End" ? "profiles" : tab === "adjust" ? "profiles" : "adjust";
    setTab(nextTab);
    tabRefs.current[nextTab]?.focus();
  }

  const sizes: { value: TextSize; label: string }[] = [
    { value: "default", label: t.a11y.textDefault },
    { value: "large", label: t.a11y.textLarge },
    { value: "larger", label: t.a11y.textLarger },
  ];
  const lineHeights: { value: LineHeight; label: string }[] = [
    { value: "default", label: t.a11y.textDefault },
    { value: "loose", label: t.a11y.wide },
    { value: "looser", label: t.a11y.wider },
  ];
  const spacings: { value: TextSpacing; label: string }[] = [
    { value: "default", label: t.a11y.textDefault },
    { value: "wide", label: t.a11y.wide },
    { value: "wider", label: t.a11y.wider },
  ];
  const readingAids: { value: ReadingAidMode; label: string }[] = [
    { value: "off", label: t.a11y.readingOff },
    { value: "guide", label: t.a11y.readingGuide },
    { value: "mask", label: t.a11y.readingMask },
  ];
  // A fixed order, so each press always moves on to the next theme.
  const schemes: { value: ColourScheme; label: string }[] = [
    { value: "light", label: t.a11y.schemeLight },
    { value: "dark", label: t.a11y.schemeDark },
    { value: "cream", label: t.a11y.schemeCream },
    { value: "yellow", label: t.a11y.schemeYellow },
  ];
  const saturations: { value: Saturation; label: string }[] = [
    { value: "default", label: t.a11y.saturationDefault },
    { value: "low", label: t.a11y.saturationLow },
    { value: "none", label: t.a11y.saturationNone },
  ];

  const profileText: Record<ProfileKey, { title: string; body: string }> = {
    reading: { title: t.a11y.profileReading, body: t.a11y.profileReadingBody },
    listen: { title: t.a11y.profileListen, body: t.a11y.profileListenBody },
    clearer: { title: t.a11y.profileClearer, body: t.a11y.profileClearerBody },
    calm: { title: t.a11y.profileCalm, body: t.a11y.profileCalmBody },
    pointer: { title: t.a11y.profilePointer, body: t.a11y.profilePointerBody },
  };

  const tabClass = (active: boolean) =>
    `flex min-h-11 flex-1 items-center justify-center rounded-[calc(var(--radius-tile)-4px)] px-3 text-[0.8125rem] font-semibold transition-colors duration-[var(--duration-base)] ${
      active
        ? `${solid} bg-[var(--brand-deep)] text-[var(--brand-foreground)] shadow-[var(--shadow-1)]`
        : "text-[var(--brand-text)] hover:bg-[var(--surface)]"
    }`;

  return (
    <>
      <ReadingAid />
      <ReadAloud />
      <div
        data-a11y-chrome=""
        onBlur={(event) => {
          // Tabbing out of the panel closes it, so it can never sit over the
          // element that now has focus (WCAG 2.4.11).
          const next = event.relatedTarget as Node | null;
          if (open && next && !event.currentTarget.contains(next)) setOpen(false);
        }}
        className="a11y-panel fixed bottom-5 right-5 z-50 print:hidden sm:bottom-7 sm:right-7 max-md:[html[data-read-aloud=true]_&]:bottom-[8.5rem]"
      >
        {/* The universal access figure: accessibility in general, not one disability. */}
        <button
          ref={triggerRef}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
          className="a11y-panel__trigger group relative grid size-16 place-items-center rounded-full bg-[var(--brand-deep)] text-[var(--brand-foreground)] shadow-[var(--shadow-lift)] transition-transform duration-[var(--duration-base)] ease-[var(--ease)] hover:scale-105"
        >
          <span aria-hidden="true" className="absolute inset-1 rounded-full ring-2 ring-[var(--brand-foreground)]" />
          <UniversalAccessIcon className="relative size-9" strokeWidth={2} />
          <span className="sr-only">{open ? t.a11y.close : t.a11y.open}</span>
          {changed > 0 ? (
            <span className="absolute -right-1 -top-1 grid min-w-6 place-items-center rounded-full border-2 border-[var(--background)] bg-[var(--highlight)] px-1 text-xs font-bold leading-5 text-[var(--highlight-ink)]">
              <span aria-hidden="true">{changed}</span>
              <span className="sr-only">
                {changed} {t.a11y.changed}
              </span>
            </span>
          ) : null}
        </button>

        {open ? (
          <div
            ref={panelRef}
            id={panelId}
            role="dialog"
            aria-labelledby={titleId}
            className="a11y-panel__dialog absolute bottom-[calc(100%+0.75rem)] right-0 flex max-h-[calc(100dvh-7.5rem)] w-[min(23.5rem,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-[var(--radius-card)] bg-[var(--surface)] shadow-[var(--shadow-lift)] ring-1 ring-[var(--border)]"
          >
            <div className="a11y-panel__header flex items-center gap-3 bg-[var(--brand-deep)] py-3.5 pl-5 pr-3 text-[var(--brand-foreground)]">
              <UniversalAccessIcon ring className="size-6 shrink-0" strokeWidth={1.6} />
              <h2 ref={titleRef} id={titleId} tabIndex={-1} className="flex-1 text-base font-bold leading-tight outline-none">
                {t.a11y.settingsTitle}
              </h2>
              <button
                type="button"
                onClick={close}
                className="grid size-10 shrink-0 place-items-center rounded-full transition-colors duration-[var(--duration-fast)] hover:bg-[var(--a11y-on-brand-tile)]"
              >
                <X aria-hidden="true" className="size-5" strokeWidth={2.25} />
                <span className="sr-only">{t.a11y.close}</span>
              </button>
            </div>

            <div className="a11y-panel__body flex-1 space-y-5 overflow-y-auto overscroll-contain px-4 pb-4 pt-4">
              <div>
                <label htmlFor={languageId} className="sr-only">
                  {t.a11y.language}
                </label>
                <div className="relative">
                  <select
                    id={languageId}
                    value={locale}
                    onChange={(event) => setLocale(event.target.value as Locale)}
                    className="min-h-11 w-full appearance-none rounded-[var(--radius-tile)] border border-[var(--border-strong)] bg-[var(--card)] px-3.5 pr-10 text-sm font-semibold"
                  >
                    {LOCALES.map((item) => (
                      <option key={item.code} value={item.code} lang={item.htmlLang}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2"
                  />
                </div>
              </div>

              <div
                role="tablist"
                aria-label={t.a11y.settingsTitle}
                className="flex gap-1 rounded-[var(--radius-tile)] bg-[var(--card)] p-1 ring-1 ring-[var(--border)]"
              >
                {(["adjust", "profiles"] as const).map((key) => (
                  <button
                    key={key}
                    ref={(node) => {
                      tabRefs.current[key] = node;
                    }}
                    type="button"
                    role="tab"
                    id={`${tabsId}-${key}-tab`}
                    aria-selected={tab === key}
                    aria-controls={`${tabsId}-${key}`}
                    tabIndex={tab === key ? 0 : -1}
                    onClick={() => setTab(key)}
                    onKeyDown={onTabKey}
                    className={tabClass(tab === key)}
                  >
                    {key === "adjust" ? t.a11y.tabAdjust : t.a11y.tabProfiles}
                  </button>
                ))}
              </div>

              {tab === "adjust" ? (
                <div role="tabpanel" id={`${tabsId}-adjust`} aria-labelledby={`${tabsId}-adjust-tab`} className="space-y-5">
                  <Group title={t.a11y.groupText}>
                    <StepTile icon={TextSizeIcon} label={t.a11y.textSize} value={prefs.textSize} options={sizes} onChange={(textSize) => setPrefs({ textSize })} announce={announce} />
                    <StepTile icon={LineSpacingIcon} label={t.a11y.lineHeight} value={prefs.lineHeight} options={lineHeights} onChange={(lineHeight) => setPrefs({ lineHeight })} announce={announce} />
                    <StepTile icon={LetterSpacingIcon} label={t.a11y.textSpacing} value={prefs.textSpacing} options={spacings} onChange={(textSpacing) => setPrefs({ textSpacing })} announce={announce} />
                    <ToggleTile id="pref-readable-font" icon={CaseSensitive} label={t.a11y.readableFont} hint={t.a11y.readableFontHint} checked={prefs.readableFont} onChange={(readableFont) => setPrefs({ readableFont })} />
                    <ToggleTile id="pref-align-left" icon={AlignLeft} label={t.a11y.alignLeft} checked={prefs.alignLeft} onChange={(alignLeft) => setPrefs({ alignLeft })} />
                    <ToggleTile id="pref-short-lines" icon={WrapText} label={t.a11y.shortLines} checked={prefs.shortLines} onChange={(shortLines) => setPrefs({ shortLines })} />
                  </Group>

                  <Group title={t.a11y.groupReading}>
                    <ToggleTile id="pref-read-aloud" icon={Volume2} label={t.a11y.readAloud} checked={prefs.readAloud} onChange={(readAloud) => setPrefs({ readAloud })} />
                    <StepTile icon={ReadingGuideIcon} label={t.a11y.readingAid} hint={t.a11y.readingAidHint} value={prefs.readingAid} options={readingAids} onChange={(readingAid) => setPrefs({ readingAid })} announce={announce} />
                    <ToggleTile id="pref-underline" icon={Link2} label={t.a11y.underline} checked={prefs.underlineLinks} onChange={(underlineLinks) => setPrefs({ underlineLinks })} />
                    <ToggleTile id="pref-highlight-headings" icon={HeadingMarkIcon} label={t.a11y.highlightHeadings} checked={prefs.highlightHeadings} onChange={(highlightHeadings) => setPrefs({ highlightHeadings })} />
                    <ToggleTile id="pref-hide-images" icon={ImageOff} label={t.a11y.hideImages} checked={prefs.hideImages} onChange={(hideImages) => setPrefs({ hideImages })} />
                    <JumpList label={t.a11y.jumpTo} empty={t.a11y.jumpEmpty} onJump={jumpTo} />
                  </Group>

                  <Group title={t.a11y.groupColour}>
                    <StepTile icon={Palette} label={t.a11y.colourScheme} value={scheme} options={schemes} onChange={setColourScheme} announce={announce} />
                    <ToggleTile
                      id="pref-contrast"
                      icon={Contrast}
                      label={t.a11y.contrast}
                      checked={prefs.contrast === "high"}
                      onChange={(next) => setPrefs(next ? { contrast: "high", palette: "default" } : { contrast: "default" })}
                    />
                    <StepTile icon={Droplets} label={t.a11y.saturation} value={prefs.saturation} options={saturations} onChange={(saturation) => setPrefs({ saturation })} announce={announce} />
                  </Group>

                  <Group title={t.a11y.groupMoreWays}>
                    <LinkTile href="/easy-read" icon={Smile} label={t.a11y.easyRead} onNavigate={() => setOpen(false)} />
                    <LinkTile href="/contact?reply=ksl-video#enquiry" icon={Hand} label={t.a11y.signLanguage} onNavigate={() => setOpen(false)} />
                    <LinkTile href="/contact?topic=format#enquiry" icon={FileText} label={t.a11y.otherFormats} onNavigate={() => setOpen(false)} />
                    <LinkTile href="/glossary" icon={BookA} label={t.a11y.glossary} onNavigate={() => setOpen(false)} />
                    <LinkTile href="/site-map" icon={MapIcon} label={t.a11y.siteMap} onNavigate={() => setOpen(false)} />
                  </Group>

                  <Group title={t.a11y.groupPointer}>
                    <ToggleTile id="pref-motion" icon={CirclePause} label={t.a11y.motion} checked={prefs.motion === "reduced"} onChange={(next) => setPrefs({ motion: next ? "reduced" : "system" })} />
                    <ToggleTile id="pref-big-cursor" icon={SquareDashedMousePointer} label={t.a11y.bigCursor} checked={prefs.bigCursor} onChange={(bigCursor) => setPrefs({ bigCursor })} />
                    <ToggleTile id="pref-strong-focus" icon={Focus} label={t.a11y.strongFocus} checked={prefs.strongFocus} onChange={(strongFocus) => setPrefs({ strongFocus })} />
                    <ToggleTile id="pref-large-targets" icon={Pointer} label={t.a11y.largeTargets} checked={prefs.largeTargets} onChange={(largeTargets) => setPrefs({ largeTargets })} />
                  </Group>
                </div>
              ) : (
                <div
                  role="tabpanel"
                  id={`${tabsId}-profiles`}
                  aria-labelledby={`${tabsId}-profiles-tab`}
                  className="a11y-panel__section space-y-2.5"
                >
                  <p className="px-0.5 text-xs leading-relaxed text-[var(--muted-foreground)]">{t.a11y.profilesIntro}</p>
                  {PROFILES.map(({ key, icon: Icon, patch }) => {
                    const on = profileIsOn(prefs, patch);
                    return (
                      <button
                        key={key}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setPrefs(on ? profileOff(patch) : patch)}
                        className={`relative flex w-full items-start gap-3.5 rounded-[var(--radius-tile)] p-3.5 text-left transition-[background-color,color,box-shadow] duration-[var(--duration-base)] ${on ? tileOn : tileOff}`}
                      >
                        <span
                          aria-hidden="true"
                          className={`grid size-11 shrink-0 place-items-center rounded-full ${
                            on ? "bg-[var(--a11y-on-brand-tile)]" : "bg-[var(--surface)] text-[var(--brand-text)]"
                          }`}
                        >
                          <Icon className="size-6" strokeWidth={1.75} />
                        </span>
                        <span className="min-w-0 flex-1 pr-6">
                          <span className="block text-sm font-bold">{profileText[key].title}</span>
                          <span className={`mt-0.5 block text-xs leading-snug ${on ? "opacity-90" : "text-[var(--muted-foreground)]"}`}>
                            {profileText[key].body}
                          </span>
                        </span>
                        <ActiveMark on={on} />
                      </button>
                    );
                  })}
                </div>
              )}

              <p role="status" className="sr-only">
                {message}
              </p>
            </div>

            {/* Always in view, so a visitor can undo from anywhere in the list. */}
            <div className="a11y-panel__footer space-y-3 border-t border-[var(--border)] bg-[var(--card)] px-4 pb-4 pt-3">
              <button
                type="button"
                onClick={() => {
                  resetPrefs();
                  announce(t.a11y.allDefault);
                }}
                className={`${solid} inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[var(--radius-tile)] bg-[var(--brand-deep)] px-4 text-sm font-bold text-[var(--brand-foreground)] shadow-[var(--shadow-1)] transition-[filter] duration-[var(--duration-fast)] hover:brightness-125`}
              >
                <RotateCcw aria-hidden="true" className="size-4" strokeWidth={2.25} />
                {t.a11y.resetAll}
                {changed > 0 ? (
                  <span className="font-medium opacity-85">
                    ({changed} {t.a11y.changed})
                  </span>
                ) : null}
              </button>
              <div className="flex items-end justify-between gap-3">
                <ul className="space-y-1 text-xs font-semibold">
                  <li>
                    <Link href="/accessibility#report-heading" onClick={() => setOpen(false)} className="text-[var(--primary)] underline underline-offset-4">
                      {t.a11y.reportIssue}
                    </Link>
                  </li>
                  <li>
                    <Link href="/accessibility" onClick={() => setOpen(false)} className="text-[var(--primary)] underline underline-offset-4">
                      {t.a11y.statementShort}
                    </Link>
                  </li>
                </ul>
                <span aria-hidden="true" className="font-display text-base font-extrabold tracking-tight text-[var(--brand-text)]">
                  KBDN
                </span>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </>
  );
}
