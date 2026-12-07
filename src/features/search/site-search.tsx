"use client";

import Form from "next/form";
import Link from "next/link";
import { useId, useState } from "react";
import { ChevronRight, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SEARCH_INDEX, type SearchEntry } from "@/lib/search-index";
import { near, normalise } from "@/lib/search-match";

/** Everyday words people type that the content says another way. */
const SYNONYMS: Record<string, string[]> = {
  pwd: ["disability", "disabilities"], pwds: ["disability", "disabilities"], plwd: ["disability", "disabilities"], disabled: ["disability", "disabilities"],
  job: ["jobs", "internship", "apprenticeship", "opportunities", "employment", "recruitment"], jobs: ["job", "internship", "apprenticeship", "opportunities", "employment", "recruitment"],
  work: ["jobs", "employment", "workplace"], vacancy: ["jobs", "opportunities"], vacancies: ["jobs", "opportunities"],
  hiring: ["recruitment", "hired"], hire: ["recruitment", "hired"], recruit: ["recruitment"],
  accommodation: ["adjustment", "adjustments"], accommodations: ["adjustment", "adjustments"],
  ksl: ["sign"], deaf: ["sign", "captions"], blind: ["screen", "partially"], law: ["act", "legal", "regulations"], legal: ["act", "law"],
  join: ["membership", "apply"], workshop: ["training"], course: ["training"], data: ["figures", "indicators"], stats: ["figures", "indicators"], statistics: ["figures", "indicators"],
};

/** Words that say nothing about what is wanted. */
const STOP = new Set(["the", "and", "a", "an", "of", "to", "in", "for", "on", "how", "what", "is", "do", "i", "my", "with", "about", "can"]);

/** 2 when the word itself matches, 1 when only one of its everyday alternatives does, 0 otherwise. */
function matches(term: string, words: string[]) {
  if (words.some((w) => near(term, w))) return 2;
  return words.some((w) => (SYNONYMS[term] ?? []).some((option) => near(option, w))) ? 1 : 0;
}

/**
 * Rank by how many of the typed words an entry matches, with a match in the
 * title worth more. Entries that match every word come first; when none do,
 * the closest partial matches are offered and the status says so.
 */
export function searchSite(query: string): { typed: string[]; results: SearchEntry[]; partial: boolean } {
  const typed = normalise(query)
    .split(" ")
    .filter((word) => word.length > 1 && !STOP.has(word));
  if (!typed.length) return { typed, results: [], partial: false };

  const scored = SEARCH_INDEX.map((item, order) => {
    let score = 0;
    let hits = 0;
    for (const term of typed) {
      const inTitle = matches(term, item.titleWords);
      const inText = inTitle ? 0 : matches(term, item.words);
      if (inTitle || inText) hits++;
      // Title beats text; the word itself beats an alternative.
      score += inTitle ? inTitle + 2 : inText ? inText - 0.5 : 0;
    }
    return { item, score, hits, order };
  }).filter((r) => r.hits > 0);

  const full = scored.filter((r) => r.hits === typed.length);
  const partial = !full.length && scored.length > 0;
  const results = (full.length ? full : scored)
    .sort((a, b) => b.hits - a.hits || b.score - a.score || a.order - b.order)
    .map((r) => r.item);

  return { typed, results, partial };
}

const SUGGESTIONS = ["recruitment toolkit", "reasonable adjustment", "internship", "sign language", "events", "membership"];

/**
 * The site search. A GET form to /search, so it works before JavaScript loads
 * and a results page can be bookmarked or shared; with JavaScript, results
 * follow the field as you type and the count is announced.
 */
export function SiteSearch({ initialQuery = "" }: { initialQuery?: string }) {
  const id = useId();
  const [query, setQuery] = useState(initialQuery);
  const { typed, results, partial } = searchSite(query);
  const shown = results.slice(0, partial ? 10 : 30);
  const closest = `${shown.length} closest ${shown.length === 1 ? "match" : "matches"}`;

  const status = !typed.length
    ? query.trim()
      ? "Type a longer word to search."
      : ""
    : !results.length
      ? `No results for “${query.trim()}”. Check the spelling, try fewer words, or use the site map.`
      : partial
        ? `Nothing matches every word in “${query.trim()}”. Showing the ${closest}.`
        : `${results.length} ${results.length === 1 ? "result" : "results"} for “${query.trim()}”${results.length > shown.length ? `, showing the first ${shown.length}` : ""}.`;

  return (
    <div className="site-search">
      <Form action="/search" role="search" aria-label="Site" className="site-search__form flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label htmlFor={id} className="block text-lg font-semibold">
            What are you looking for?
          </label>
          <p id={`${id}-hint`} className="mt-1 text-sm text-[var(--muted-foreground)]">
            Search pages, resources, news, events, opportunities and the glossary. Abbreviations such as PWD and small typos
            are fine.
          </p>
          <div className="relative mt-3">
            <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-[var(--muted-foreground)]" />
            <input
              id={id}
              name="q"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-describedby={`${id}-hint`}
              autoComplete="off"
              enterKeyHint="search"
              className="min-h-12 w-full rounded-full border border-[var(--input)] bg-[var(--card)] pl-12 pr-4 text-lg"
            />
          </div>
        </div>
        <Button type="submit" size="pill" className="sm:min-h-12">
          Search
        </Button>
      </Form>

      <p role="status" className="site-search__status mt-8 text-lg font-semibold empty:hidden">
        {status}
      </p>

      {!typed.length ? (
        <div className="site-search__suggestions mt-8">
          <h2 className="text-xl font-bold">Popular searches</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {SUGGESTIONS.map((term) => (
              <li key={term}>
                <Link
                  href={`/search?q=${encodeURIComponent(term)}`}
                  onClick={(event) => {
                    event.preventDefault();
                    setQuery(term);
                    window.history.replaceState(null, "", `/search?q=${encodeURIComponent(term)}`);
                  }}
                  className="inline-flex min-h-11 items-center rounded-full border border-[var(--border)] bg-[var(--card)] px-4 font-medium text-[var(--primary)] underline-offset-4 hover:underline"
                >
                  <span className="sr-only">Search for </span>
                  {term}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {shown.length ? (
        <ol className="site-search__results mt-6 grid gap-4" aria-label="Search results">
          {shown.map((item) => (
            <li key={`${item.kind}-${item.href}-${item.title}`}>
              <Link
                href={item.href}
                className="site-search__result group flex items-start justify-between gap-4 rounded-[var(--radius-tile)] border border-[var(--border)] bg-[var(--card)] p-5 transition-[border-color,box-shadow] duration-[var(--duration-base)] hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-1)]"
              >
                <span>
                  <span className="block text-sm font-semibold uppercase tracking-wide text-[var(--muted-foreground)]">{item.kind}</span>
                  <span className="mt-1 block text-xl font-bold text-[var(--primary)] underline-offset-4 group-hover:underline">
                    {item.title}
                  </span>
                  <span className="mt-1.5 block text-[var(--muted-foreground)]">{item.summary}</span>
                </span>
                <ChevronRight aria-hidden="true" className="mt-7 size-5 shrink-0 text-[var(--primary)]" />
              </Link>
            </li>
          ))}
        </ol>
      ) : null}
    </div>
  );
}
