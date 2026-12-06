import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { PageHeader, Section } from "@/components/site/page-shell";
import { PHOTOS } from "@/data/media";
import { MORE_PAGES, NAV } from "@/lib/site";

export const metadata: Metadata = {
  title: "Site map",
  description: "Every page on this site, with a line on what each one is for.",
};

/**
 * The site map: a second way to reach every page besides the navigation, as
 * WCAG 2.4.5 (Multiple Ways, AA) asks. It is built from the same NAV list as
 * the header, so it cannot fall out of step when a section is added.
 */

function PageList({ items }: { items: readonly { href: string; label: string; description: string }[] }) {
  return (
    <ul className="sitemap__list mt-6 grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className="sitemap__link group flex h-full items-start justify-between gap-4 rounded-[var(--radius-tile)] border border-[var(--border)] bg-[var(--card)] p-5 transition-[border-color,box-shadow] duration-[var(--duration-base)] hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-1)]"
          >
            <span>
              <span className="block text-lg font-bold text-[var(--primary)] underline-offset-4 group-hover:underline">
                {item.label}
              </span>
              <span className="mt-1 block text-sm text-[var(--muted-foreground)]">{item.description}</span>
            </span>
            <ChevronRight aria-hidden="true" className="mt-1 size-5 shrink-0 text-[var(--primary)]" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function SitemapPage() {
  return (
    <>
      <PageHeader
        eyebrow="Site map"
        title="Site map"
        lead="Every page on this site in one list, for when the menu is not the quickest way in."
        photo={PHOTOS.venue}
      />

      <Section labelledBy="sitemap-sections-heading">
        <h2 id="sitemap-sections-heading" className="text-3xl font-bold tracking-tight">
          Main sections
        </h2>
        <PageList items={NAV} />
      </Section>

      <Section tinted labelledBy="sitemap-more-heading">
        <h2 id="sitemap-more-heading" className="text-3xl font-bold tracking-tight">
          More pages
        </h2>
        <PageList items={MORE_PAGES} />
      </Section>
    </>
  );
}
