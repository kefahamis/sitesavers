"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CalendarDays, CircleCheck, Clock, MapPin, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { OPPORTUNITIES } from "@/data/more-content";

const ANY = "any";
const TYPES = Array.from(new Set(OPPORTUNITIES.map((o) => o.type))).sort();
const REGIONS = Array.from(new Set(OPPORTUNITIES.map((o) => o.region))).sort();
const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

function Filter({ id, label, value, onChange, options, anyLabel }: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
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

/**
 * Internships, jobs, apprenticeships and mentoring from member employers. Each
 * listing states the adjustments on offer and every way to apply before anyone
 * has to ask, because asking is itself a barrier.
 */
export function OpportunityBoard() {
  const [type, setType] = useState(ANY);
  const [region, setRegion] = useState(ANY);

  const results = useMemo(
    () => OPPORTUNITIES.filter((o) => (type === ANY || o.type === type) && (region === ANY || o.region === region)),
    [type, region],
  );

  return (
    <div className="opportunity-board">
      <div role="search" aria-label="Opportunities" className="grid gap-5 rounded-[var(--radius-2xl)] bg-[var(--surface)] p-6 sm:grid-cols-2">
        <Filter id="opp-type" label="Type of opportunity" value={type} onChange={setType} options={TYPES} anyLabel="All types" />
        <Filter id="opp-region" label="Where" value={region} onChange={setRegion} options={REGIONS} anyLabel="Anywhere" />
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p role="status" className="font-semibold">
          {results.length === 1 ? "1 opportunity" : `${results.length} opportunities`}
        </p>
        {type !== ANY || region !== ANY ? (
          <Button type="button" size="pill-sm" variant="outline" onClick={() => { setType(ANY); setRegion(ANY); }}>
            Clear filters
          </Button>
        ) : null}
      </div>

      {results.length === 0 ? (
        <p className="mt-6 rounded-[var(--radius-2xl)] bg-[var(--card)] p-8 text-lg ring-1 ring-[var(--border)]">
          Nothing matches right now. Clear the filters, or{" "}
          <Link className="font-semibold text-[var(--primary)] underline underline-offset-4" href="/contact#enquiry">
            ask the secretariat
          </Link>{" "}
          to tell you when something does.
        </p>
      ) : (
        <ul className="mt-6 grid gap-7">
          {results.map((o) => (
            <li key={o.id}>
              <article aria-labelledby={`${o.id}-title`} className="rounded-[var(--radius-2xl)] bg-[var(--card)] p-7 shadow-[var(--shadow-2)] ring-1 ring-[var(--border)] sm:p-[1.875rem]">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-wide text-[var(--highlight-text)]">
                      {o.type} · {o.employer}
                    </p>
                    <h3 id={`${o.id}-title`} className="scroll-mt-32 mt-2 text-2xl font-bold leading-snug">
                      {o.title}
                    </h3>
                  </div>
                </div>
                <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[var(--muted-foreground)]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin aria-hidden="true" className="size-4 text-[var(--highlight-text)]" />
                    {o.region}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock aria-hidden="true" className="size-4 text-[var(--highlight-text)]" />
                    {o.workPattern}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays aria-hidden="true" className="size-4 text-[var(--highlight-text)]" />
                    Closes <time dateTime={o.closes}>{formatDate(o.closes)}</time>
                  </span>
                </p>
                <p className="mt-4 text-lg">{o.summary}</p>
                <div className="mt-6 grid gap-6 border-t border-[var(--border)] pt-5 md:grid-cols-2">
                  <div>
                    <h4 className="font-semibold">Adjustments offered</h4>
                    <ul className="mt-3 space-y-2">
                      {o.adjustments.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CircleCheck aria-hidden="true" className="mt-1 size-4 shrink-0 text-[var(--highlight-text)]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold">Ways to apply</h4>
                    <ul className="mt-3 space-y-2">
                      {o.applyBy.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Send aria-hidden="true" className="mt-1 size-4 shrink-0 text-[var(--highlight-text)]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <p className="mt-6">
                  <Button asChild size="pill-sm" variant="highlight">
                    <Link href={`/contact?topic=general&about=${encodeURIComponent(`${o.title}, ${o.employer}`)}#enquiry`}>
                      How to apply<span className="sr-only">: {o.title}, {o.employer}</span>
                    </Link>
                  </Button>
                </p>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
