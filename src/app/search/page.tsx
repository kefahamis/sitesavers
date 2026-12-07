import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { PageHeader, Section } from "@/components/site/page-shell";
import { PHOTOS } from "@/data/media";
import { SiteSearch } from "@/features/search/site-search";

export const metadata: Metadata = {
  title: "Search",
  description: "Search the site's pages, resources, news, events, opportunities and glossary.",
};

type SearchParams = Promise<{ q?: string | string[] }>;

/** Reads the query from the URL inside Suspense, so the page itself stays prerendered. */
async function SearchFromUrl({ searchParams }: { searchParams: SearchParams }) {
  const { q } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : q) ?? "";
  // Keyed on the query so a new search from the header resets the field.
  return <SiteSearch key={query} initialQuery={query} />;
}

export default function SearchPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <>
      <PageHeader
        eyebrow="Search"
        title="Search the site"
        lead="Find a page, toolkit, article, event, opportunity or term by typing what you need, in your own words."
        photo={PHOTOS.listening}
      />

      <Section labelledBy="search-heading">
        <h2 id="search-heading" className="sr-only">
          Search and results
        </h2>
        <div className="mx-auto max-w-3xl">
          <Suspense fallback={<SiteSearch />}>
            <SearchFromUrl searchParams={searchParams} />
          </Suspense>
          <p className="mt-12 text-[var(--muted-foreground)]">
            Prefer to browse? The{" "}
            <Link href="/site-map" className="font-semibold text-[var(--primary)] underline underline-offset-4">
              site map
            </Link>{" "}
            lists every page with a line on what it is for.
          </p>
        </div>
      </Section>
    </>
  );
}
