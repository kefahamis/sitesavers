"use client";

import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";

import { DICTIONARY, LOCALES, type Dictionary, type Locale } from "@/lib/i18n";

const STORAGE_KEY = "kbdn-locale";

/**
 * The chosen language is browser state, not React state: it is read from
 * storage and shared by every component. `useSyncExternalStore` is the right
 * shape for that — it gives the server a defined snapshot ("en") and lets the
 * client correct it during hydration without an effect that sets state.
 */
const listeners = new Set<() => void>();
let current: Locale = "en";
let hydrated = false;

function getSnapshot(): Locale {
  if (!hydrated) {
    hydrated = true;
    try {
      const stored = localStorage.getItem(STORAGE_KEY) as Locale | null;
      if (stored && LOCALES.some((locale) => locale.code === stored)) current = stored;
    } catch {
      /* Storage unavailable: this visit stays in English. */
    }
  }
  return current;
}

const getServerSnapshot = (): Locale => "en";

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function publish(next: Locale) {
  current = next;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* Not persisted; the choice still applies for this visit. */
  }
  listeners.forEach((listener) => listener());
}

const LocaleContext = createContext<{
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
}>({ locale: "en", setLocale: () => {}, t: DICTIONARY.en });

export function LocaleProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // The document language must follow the interface language, or a screen
  // reader keeps announcing Kiswahili copy with English pronunciation rules.
  useEffect(() => {
    const match = LOCALES.find((item) => item.code === locale);
    if (match) document.documentElement.lang = match.htmlLang;
  }, [locale]);

  return (
    <LocaleContext.Provider
      value={{ locale, setLocale: publish, t: DICTIONARY[locale] as Dictionary }}
    >
      {children}
    </LocaleContext.Provider>
  );
}

export const useLocale = () => useContext(LocaleContext);
