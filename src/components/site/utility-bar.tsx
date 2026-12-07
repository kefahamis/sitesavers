"use client";

import { Languages, Mail, MapPin, Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

import { LOCALES, type Locale } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import { useLocale } from "./locale-provider";
import { setTheme } from "@/lib/a11y-prefs";


/**
 * The theme lives on the <html> element, set before first paint by a script in
 * the document head. Reading it with `useSyncExternalStore` keeps the button
 * label in step with the class without an effect that sets state.
 */
function subscribeToTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

/**
 * The light/dark button in the utility bar. Hidden at the client's request on
 * 2026-12-06 and shown again on 2026-12-07; set to false to hide it. The
 * display preferences panel (Colour theme) offers every theme either way.
 */
const SHOW_THEME_TOGGLE = true;

const readTheme = () => document.documentElement.classList.contains("dark");
const readServerTheme = () => false;

/**
 * Preferences live here rather than in the primary navigation. They are
 * settings, used once, and putting them beside the sections made the main bar
 * read as a row of equally important choices.
 */
export function UtilityBar() {
  const { locale, setLocale, t } = useLocale();
  const isDark = useSyncExternalStore(subscribeToTheme, readTheme, readServerTheme);

  function toggleTheme() {
    setTheme(!isDark);
  }

  return (
    <div className="site-utility bg-[var(--brand-deep)] text-[var(--brand-foreground)]">
      <div className="mx-auto flex max-w-page wide:max-w-page-wide flex-wrap items-center gap-x-6 gap-y-1 px-4 py-2 sm:px-6">
        <ul className="site-utility__contact hidden shrink-0 items-center gap-5 text-xs lg:flex">
          <li>
            <a href={`mailto:${SITE.email}`} className="inline-flex min-h-8 items-center gap-1.5 hover:underline hover:underline-offset-4">
              <Mail aria-hidden="true" className="size-3.5 text-[var(--highlight-on-brand)]" />
              {SITE.email}
            </a>
          </li>
          <li className="inline-flex items-center gap-1.5">
            <MapPin aria-hidden="true" className="size-3.5 text-[var(--highlight-on-brand)]" />
            {SITE.address}
          </li>
        </ul>

        <p className="site-utility__notice min-w-0 text-xs text-[var(--brand-foreground)]/75 max-lg:order-last max-lg:basis-full lg:flex-1 lg:truncate lg:text-right">{t.demoNotice}</p>

        <div className="site-utility__controls flex shrink-0 items-center gap-1 max-lg:ml-auto">
          <Languages aria-hidden="true" className="size-3.5 text-[var(--brand-foreground)]/65" />
          <label htmlFor="language" className="sr-only">
            {t.language}
          </label>
          <select
            id="language"
            value={locale}
            onChange={(event) => setLocale(event.target.value as Locale)}
            className="min-h-8 rounded-[var(--radius-sm)] border border-transparent bg-transparent py-0.5 pl-1 pr-5 text-xs font-medium text-[var(--brand-foreground)] hover:border-[var(--brand-foreground)]/30 focus-visible:border-[var(--brand-foreground)]/30"
          >
            {LOCALES.map((option) => (
              <option key={option.code} value={option.code} lang={option.htmlLang} className="text-black">
                {option.label}
              </option>
            ))}
          </select>

          {SHOW_THEME_TOGGLE ? (
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? t.themeToLight : t.themeToDark}
            className="ml-1 inline-flex min-h-8 items-center gap-1.5 rounded-[var(--radius-sm)] border border-transparent px-1.5 text-xs font-medium hover:border-[var(--brand-foreground)]/30"
          >
            {isDark ? (
              <Sun aria-hidden="true" className="size-3.5" />
            ) : (
              <Moon aria-hidden="true" className="size-3.5" />
            )}
            <span>{isDark ? t.light : t.dark}</span>
          </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function SkipLink() {
  const { t } = useLocale();
  return (
    <a
      href="#main"
      className="sr-only-focusable absolute left-4 top-4 z-50 rounded-[var(--radius)] bg-[var(--primary)] px-4 py-3 font-semibold text-[var(--primary-foreground)]"
    >
      {t.skipToContent}
    </a>
  );
}
