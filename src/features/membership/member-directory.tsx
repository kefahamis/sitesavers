"use client";

import { useMemo, useState } from "react";
import { CircleCheck, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MEMBERS } from "@/data/content";

const ANY = "any";
const SECTORS = Array.from(new Set(MEMBERS.map((m) => m.sector))).sort();
const REGIONS = Array.from(new Set(MEMBERS.map((m) => m.region))).sort();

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
 * The member directory: every member and its public commitment, searchable and
 * filterable. "Completed the self-assessment" says only that it was done; the
 * result is never published, as the ToR requires.
 */
export function MemberDirectory() {
  const [query, setQuery] = useState("");
  const [sector, setSector] = useState(ANY);
  const [region, setRegion] = useState(ANY);
  const [assessedOnly, setAssessedOnly] = useState(false);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return MEMBERS.filter(
      (m) =>
        (!needle || m.name.toLowerCase().includes(needle) || m.commitment.toLowerCase().includes(needle)) &&
        (sector === ANY || m.sector === sector) &&
        (region === ANY || m.region === region) &&
        (!assessedOnly || m.assessed),
    );
  }, [query, sector, region, assessedOnly]);

  const filtered = query !== "" || sector !== ANY || region !== ANY || assessedOnly;

  return (
    <div className="member-directory">
      <div role="search" aria-label="Members" className="member-directory__filters grid gap-5 rounded-[var(--radius-2xl)] bg-[var(--surface)] p-6 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Label htmlFor="member-search" className="text-sm font-medium">
            Search by name or commitment
          </Label>
          <div className="relative mt-2">
            <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[var(--muted-foreground)]" />
            <Input
              id="member-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="min-h-12 rounded-full border-[var(--border-strong)] bg-[var(--background)] pl-11"
            />
          </div>
        </div>
        <Filter id="member-sector" label="Sector" value={sector} onChange={setSector} options={SECTORS} anyLabel="All sectors" />
        <Filter id="member-region" label="Region" value={region} onChange={setRegion} options={REGIONS} anyLabel="All regions" />
        <label htmlFor="member-assessed" className="flex min-h-12 cursor-pointer items-center gap-3 self-end rounded-full border border-[var(--border-strong)] bg-[var(--background)] px-5">
          <input
            id="member-assessed"
            type="checkbox"
            checked={assessedOnly}
            onChange={(event) => setAssessedOnly(event.target.checked)}
            className="size-5 shrink-0 accent-[var(--primary)]"
          />
          <span className="text-sm font-medium">Completed the self-assessment only</span>
        </label>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p role="status" className="font-semibold">
          {results.length === MEMBERS.length
            ? `Showing all ${MEMBERS.length} members`
            : `Showing ${results.length} of ${MEMBERS.length} members`}
        </p>
        {filtered ? (
          <Button
            type="button"
            size="pill-sm"
            variant="outline"
            onClick={() => {
              setQuery("");
              setSector(ANY);
              setRegion(ANY);
              setAssessedOnly(false);
            }}
          >
            Clear filters
          </Button>
        ) : null}
      </div>

      {results.length === 0 ? (
        <p className="mt-6 rounded-[var(--radius-2xl)] bg-[var(--card)] p-8 text-lg ring-1 ring-[var(--border)]">
          No members match. Try a different sector or region, or clear the filters.
        </p>
      ) : (
        <div id="members" className="membership-members__table mt-6 overflow-hidden rounded-[var(--radius-2xl)] bg-[var(--card)] shadow-[var(--shadow-2)] ring-1 ring-[var(--border)]">
          {/* Focusable so keyboard users can scroll it sideways on narrow screens (WCAG 2.1.1). */}
          <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Member organisations table">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">
                Member organisations, their sector, region, year joined, whether they completed the
                self-assessment, and their current public commitment.
              </caption>
              <thead className="bg-[var(--brand-deep)] text-[var(--brand-foreground)]">
                <tr>
                  <th scope="col" className="px-5 py-4 font-semibold">Organisation</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Sector</th>
                  <th scope="col" className="hidden px-5 py-4 font-semibold md:table-cell">Region</th>
                  <th scope="col" className="hidden px-5 py-4 font-semibold sm:table-cell">Joined</th>
                  <th scope="col" className="hidden px-5 py-4 font-semibold lg:table-cell">Self-assessment</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Public commitment</th>
                </tr>
              </thead>
              <tbody>
                {results.map((member) => (
                  <tr key={member.id} className="border-b border-[var(--border)] align-top last:border-b-0 even:bg-[var(--surface)]">
                    <th scope="row" className="px-5 py-4 font-semibold">{member.name}</th>
                    <td className="px-5 py-4 text-[var(--muted-foreground)]">{member.sector}</td>
                    <td className="hidden px-5 py-4 text-[var(--muted-foreground)] md:table-cell">{member.region}</td>
                    <td className="hidden px-5 py-4 tabular-nums text-[var(--muted-foreground)] sm:table-cell">{member.joined}</td>
                    <td className="hidden px-5 py-4 lg:table-cell">
                      {member.assessed ? (
                        <span className="inline-flex items-center gap-1.5 font-medium">
                          <CircleCheck aria-hidden="true" className="size-4 text-[var(--highlight-text)]" />
                          Completed
                        </span>
                      ) : (
                        <span className="text-[var(--muted-foreground)]">Not yet</span>
                      )}
                    </td>
                    <td className="px-5 py-4">{member.commitment}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
