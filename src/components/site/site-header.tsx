"use client";

import Form from "next/form";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useRef, useState } from "react";
import { ArrowRight, Menu, Search, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { KBDN_LOGO } from "@/data/media";
import { NAV, SITE } from "@/lib/site";
import { useLocale } from "./locale-provider";

/** The search field takes focus when it appears, because the visitor just asked for it. Stable, so it runs once per opening. */
const focusOnOpen = (node: HTMLInputElement | null) => node?.focus();

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const searchToggle = useRef<HTMLButtonElement>(null);
  const searchId = useId();
  const { t } = useLocale();

  /** Close the search row and give focus back to the button that opened it. */
  const closeSearch = () => {
    setSearching(false);
    searchToggle.current?.focus();
  };

  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="site-header sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--background)] shadow-[var(--shadow-1)]">
      <div className="mx-auto flex max-w-page wide:max-w-page-wide items-center gap-4 px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="site-header__logo shrink-0 rounded-[var(--radius-sm)]"
          aria-label={`${SITE.name} — ${t.home}`}
        >
          {/* The network's own mark on the header itself, no tile. Its navy
              wordmark would vanish on the dark themes, so there it is shown
              reversed out in a single light colour. */}
          <Image
            src={KBDN_LOGO.src}
            alt=""
            width={KBDN_LOGO.width}
            height={KBDN_LOGO.height}
            priority
            className="block h-11 w-auto sm:h-12 dark:brightness-0 dark:invert"
          />
        </Link>

        <nav aria-label="Main" className="site-header__nav mx-auto hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  className="relative inline-flex min-h-11 items-center rounded-[var(--radius-sm)] px-3 text-base font-medium transition-colors duration-[var(--duration-fast)] hover:bg-[var(--surface)] aria-[current=page]:font-semibold aria-[current=page]:text-[var(--primary)]"
                >
                  {t.nav[item.href]}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-2.5 -bottom-[18px] h-[3px] rounded-full ${
                      isCurrent(item.href) ? "bg-[var(--highlight)]" : "bg-transparent"
                    }`}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions ml-auto flex items-center gap-2 lg:ml-0">
          <Button
            ref={searchToggle}
            type="button"
            variant="outline"
            size="sm"
            className="site-header__search-toggle"
            aria-expanded={searching}
            aria-controls={`${searchId}-row`}
            onClick={() => {
              setOpen(false);
              setSearching((value) => !value);
            }}
          >
            {searching ? <X aria-hidden="true" className="size-4" /> : <Search aria-hidden="true" className="size-4" />}
            {t.search}
          </Button>
          <Button asChild variant="highlight" size="pill" className="hidden sm:inline-flex">
            <Link href="/membership#apply">
              {t.join}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => {
              setSearching(false);
              setOpen((value) => !value);
            }}
          >
            {open ? <X aria-hidden="true" className="size-4" /> : <Menu aria-hidden="true" className="size-4" />}
            {t.menu}
          </Button>
        </div>
      </div>

      {searching ? (
        <div id={`${searchId}-row`} className="site-header__search border-t border-[var(--border)]">
          <Form
            action="/search"
            role="search"
            aria-label="Site"
            onSubmit={() => setSearching(false)}
            onKeyDown={(event) => {
              if (event.key === "Escape") closeSearch();
            }}
            className="mx-auto flex max-w-page wide:max-w-page-wide items-center gap-2 px-4 py-3 sm:px-6"
          >
            <label htmlFor={`${searchId}-q`} className="sr-only">
              {t.searchLabel}
            </label>
            <div className="relative flex-1">
              <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-[1.125rem] -translate-y-1/2 text-[var(--muted-foreground)]" />
              <input
                ref={focusOnOpen}
                id={`${searchId}-q`}
                name="q"
                type="search"
                autoComplete="off"
                enterKeyHint="search"
                placeholder={t.searchPlaceholder}
                className="min-h-11 w-full rounded-full border border-[var(--input)] bg-[var(--card)] pl-11 pr-4 text-base"
              />
            </div>
            <Button type="submit" size="sm" className="min-h-11">
              {t.search}
            </Button>
          </Form>
        </div>
      ) : null}

      {open ? (
        <nav id="mobile-nav" aria-label="Main" className="site-header__mobile-nav border-t border-[var(--border)] lg:hidden">
          <ul className="mx-auto max-w-page wide:max-w-page-wide px-4 py-2 sm:px-6">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 flex-col justify-center rounded-[var(--radius-sm)] px-3 py-2 aria-[current=page]:bg-[var(--surface)] aria-[current=page]:font-semibold"
                >
                  <span className="text-sm font-medium">{t.nav[item.href]}</span>
                  <span className="text-xs text-[var(--muted-foreground)]">{item.description}</span>
                </Link>
              </li>
            ))}
            <li className="px-3 pb-3">
              <Button asChild className="w-full" onClick={() => setOpen(false)}>
                <Link href="/membership#apply">{t.join}</Link>
              </Button>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
