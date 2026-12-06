"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  BookOpen,
  ChartColumn,
  Download,
  FileSpreadsheet,
  FileText,
  Scale,
  Search,
  Video,
  Wrench,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  RESOURCES,
  RESOURCE_AUDIENCES,
  RESOURCE_TOPICS,
  RESOURCE_TYPES,
  RESOURCE_YEARS,
  type ResourceType,
} from "@/data/content";

const TYPE_ICONS: Record<ResourceType, typeof Wrench> = {
  Toolkit: Wrench,
  Report: ChartColumn,
  "Policy or legal": Scale,
  Guide: BookOpen,
  Template: FileSpreadsheet,
  Video: Video,
};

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
        className="mt-2 min-h-12 w-full rounded-full border border-[var(--border-strong)] bg-[var(--background)] px-5 text-sm"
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
    <div className="resource-library grid items-start gap-7 lg:grid-cols-[300px_1fr]">
      <form
        className="resource-filters h-fit rounded-[var(--radius-2xl)] bg-[var(--card)] p-7 shadow-[var(--shadow-2)] lg:sticky lg:top-32"
        role="search"
        aria-label="Filter resources"
        onSubmit={(event) => event.preventDefault()}
      >
        <h2 className="font-title text-xl font-bold">Find a resource</h2>
        <span aria-hidden="true" className="mt-2 block h-[3px] w-12 bg-[var(--highlight)]" />

        <div className="mt-5">
          <Label htmlFor="resource-search" className="text-sm font-medium">
            Search by keyword
          </Label>
          <div className="relative mt-2">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[var(--muted-foreground)]"
            />
            <Input
              id="resource-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="min-h-12 rounded-full border-[var(--border-strong)] pl-11"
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
          <Button type="button" variant="outline" size="pill-sm" className="mt-6 w-full" onClick={clearAll}>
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
          <div className="mt-6 rounded-[var(--radius-2xl)] border-2 border-dashed border-[var(--border-strong)] bg-[var(--card)] p-10 text-center">
            <h3 className="text-lg font-semibold">No resources match those filters</h3>
            <p className="mx-auto mt-2 max-w-[44ch] text-[var(--muted-foreground)]">
              Try removing a filter, or search for a broader term such as
              &ldquo;recruitment&rdquo;.
            </p>
            <Button type="button" size="pill-sm" className="mt-5" onClick={clearAll}>
              Clear all filters
            </Button>
          </div>
        ) : (
          <ul className="resource-library__results mt-6 grid gap-7 sm:grid-cols-2">
            {results.map((resource) => {
              const Icon = TYPE_ICONS[resource.type];
              return (
                <li
                  key={resource.id}
                  className="resource-card flex flex-col rounded-[var(--radius-2xl)] bg-[var(--card)] p-2.5 shadow-[var(--shadow-2)] ring-1 ring-[var(--border)]"
                >
                  <div className="resource-card__tile flex h-36 items-end justify-between rounded-[var(--radius-lg)] bg-[var(--brand)] p-5 text-[var(--brand-foreground)]">
                    <span className="flex flex-wrap gap-2">
                      <span className="rounded-full bg-[var(--highlight)] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[var(--highlight-ink)]">
                        {resource.type}
                      </span>
                      {resource.featured ? (
                        <span className="rounded-full bg-[var(--brand-foreground)] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[var(--brand-deep)]">
                          Featured
                        </span>
                      ) : null}
                    </span>
                    <Icon aria-hidden="true" className="size-16 opacity-80" strokeWidth={1.3} />
                  </div>
                  <h3 className="px-4 pt-5 text-xl font-bold leading-snug">{resource.title}</h3>
                  <p className="flex-1 px-4 pt-2 text-[var(--muted-foreground)]">{resource.summary}</p>

                  <div className="resource-card__meta mt-5 rounded-[var(--radius-lg)] bg-[var(--surface)] p-5">
                    <dl className="flex justify-between gap-4 text-sm">
                      <div>
                        <dt className="text-[var(--muted-foreground)]">For</dt>
                        <dd className="font-semibold">{resource.audience}</dd>
                      </div>
                      <div className="text-right">
                        <dt className="text-[var(--muted-foreground)]">Published</dt>
                        <dd className="font-semibold">{resource.year}</dd>
                      </div>
                    </dl>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <Button asChild size="pill-sm" className="h-auto min-h-12 whitespace-normal py-2 text-left">
                        <Link href={`/resources/${resource.id}`}>
                          <FileText aria-hidden="true" className="size-4" />
                          <span>
                            {resource.fileFormat === "Video" ? "Read the transcript" : "Read online"}
                            <span className="sr-only">: {resource.title}</span>
                          </span>
                        </Link>
                      </Button>
                      <Button asChild size="pill-sm" variant="outline" className="h-auto min-h-12 whitespace-normal py-2 text-left">
                        <Link href={`/resources/${resource.id}#download`}>
                          {resource.fileFormat === "Video" ? (
                            <Video aria-hidden="true" className="size-4" />
                          ) : (
                            <Download aria-hidden="true" className="size-4" />
                          )}
                          <span>
                            {resource.fileFormat === "Video" ? "Watch" : "Download"} ({resource.fileFormat},{" "}
                            {resource.fileSize})<span className="sr-only">: {resource.title}</span>
                          </span>
                        </Link>
                      </Button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
