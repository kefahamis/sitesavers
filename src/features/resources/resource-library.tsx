"use client";

import { useMemo, useState } from "react";
import { Download, FileText, Search, X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  RESOURCES,
  RESOURCE_AUDIENCES,
  RESOURCE_TOPICS,
  RESOURCE_TYPES,
  RESOURCE_YEARS,
} from "@/data/content";

const ANY = "any";

function FilterSelect({
  id,
  label,
  value,
  onChange,
  options,
  anyLabel,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly string[];
  anyLabel: string;
}) {
  return (
    <div>
      <Label htmlFor={id} className="text-sm font-medium">
        {label}
      </Label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 min-h-11 w-full rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--background)] px-3 text-sm"
      >
        <option value={ANY}>{anyLabel}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

export function ResourceLibrary() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState(ANY);
  const [topic, setTopic] = useState(ANY);
  const [year, setYear] = useState(ANY);
  const [audience, setAudience] = useState(ANY);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return RESOURCES.filter((resource) => {
      const matchesQuery =
        !needle ||
        resource.title.toLowerCase().includes(needle) ||
        resource.summary.toLowerCase().includes(needle) ||
        resource.topics.some((t) => t.toLowerCase().includes(needle));
      return (
        matchesQuery &&
        (type === ANY || resource.type === type) &&
        (topic === ANY || resource.topics.includes(topic)) &&
        (year === ANY || resource.year === year) &&
        (audience === ANY || resource.audience === audience)
      );
    });
  }, [query, type, topic, year, audience]);

  const filtered = query !== "" || [type, topic, year, audience].some((value) => value !== ANY);

  function clearAll() {
    setQuery("");
    setType(ANY);
    setTopic(ANY);
    setYear(ANY);
    setAudience(ANY);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
      <form
        className="h-fit rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-5"
        role="search"
        aria-label="Filter resources"
        onSubmit={(event) => event.preventDefault()}
      >
        <h2 className="text-base font-semibold">Find a resource</h2>

        <div className="mt-4">
          <Label htmlFor="resource-search" className="text-sm font-medium">
            Search by keyword
          </Label>
          <div className="relative mt-2">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[var(--muted-foreground)]"
            />
            <Input
              id="resource-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="min-h-11 border-[var(--border-strong)] pl-9"
            />
          </div>
        </div>

        <div className="mt-4 space-y-4">
          <FilterSelect id="filter-type" label="Resource type" value={type} onChange={setType} options={RESOURCE_TYPES} anyLabel="Any type" />
          <FilterSelect id="filter-topic" label="Topic" value={topic} onChange={setTopic} options={RESOURCE_TOPICS} anyLabel="Any topic" />
          <FilterSelect id="filter-audience" label="Written for" value={audience} onChange={setAudience} options={RESOURCE_AUDIENCES} anyLabel="Anyone" />
          <FilterSelect id="filter-year" label="Year" value={year} onChange={setYear} options={RESOURCE_YEARS} anyLabel="Any year" />
        </div>

        {filtered ? (
          <Button type="button" variant="outline" className="mt-5 w-full" onClick={clearAll}>
            <X aria-hidden="true" className="size-4" />
            Clear all filters
          </Button>
        ) : null}
      </form>

      <div>
        {/* Result count is announced, so a filter change is not a silent one. */}
        <p aria-live="polite" className="text-sm font-medium">
          {results.length === RESOURCES.length
            ? `Showing all ${results.length} resources`
            : `${results.length} of ${RESOURCES.length} resources match your filters`}
        </p>

        {results.length === 0 ? (
          <div className="mt-6 rounded-[var(--radius-lg)] border border-dashed border-[var(--border-strong)] p-10 text-center">
            <h3 className="text-lg font-semibold">No resources match those filters</h3>
            <p className="mx-auto mt-2 max-w-[44ch] text-[var(--muted-foreground)]">
              Try removing a filter, or search for a broader term such as
              &ldquo;recruitment&rdquo;.
            </p>
            <Button type="button" className="mt-5" onClick={clearAll}>
              Clear all filters
            </Button>
          </div>
        ) : (
          <ul className="mt-6 grid gap-5 sm:grid-cols-2">
            {results.map((resource) => (
              <li
                key={resource.id}
                className="flex flex-col rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] p-6 shadow-[var(--shadow-1)]"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary">{resource.type}</Badge>
                  {resource.featured ? <Badge>Featured</Badge> : null}
                </div>
                <h3 className="mt-3 text-lg font-semibold">{resource.title}</h3>
                <p className="mt-2 flex-1 text-sm text-[var(--muted-foreground)]">{resource.summary}</p>

                <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 text-sm text-[var(--muted-foreground)]">
                  <div className="flex gap-1">
                    <dt className="font-medium">For:</dt>
                    <dd>{resource.audience}</dd>
                  </div>
                  <div className="flex gap-1">
                    <dt className="font-medium">Published:</dt>
                    <dd>{resource.year}</dd>
                  </div>
                </dl>

                <p className="mt-5">
                  <a
                    href="#"
                    onClick={(event) => event.preventDefault()}
                    className="inline-flex min-h-11 items-center gap-2 font-medium text-[var(--primary)] underline-offset-4 hover:underline"
                  >
                    {resource.fileFormat === "Video" ? (
                      <FileText aria-hidden="true" className="size-4" />
                    ) : (
                      <Download aria-hidden="true" className="size-4" />
                    )}
                    {resource.fileFormat === "Video" ? "Watch" : "Download"} {resource.title}
                    <span className="font-normal text-[var(--muted-foreground)]">
                      ({resource.fileFormat}, {resource.fileSize})
                    </span>
                  </a>
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
