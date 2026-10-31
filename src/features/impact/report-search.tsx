"use client";

import { useId, useState } from "react";
import { Search } from "lucide-react";

import { type AreaId } from "./report-nav";

/** Accept loose input, normalise it, and show what was understood. */
const normalise = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

const SYNONYMS: Record<string, string> = {
  pwd: "disability", pwds: "disability", plwd: "disability", disabled: "disability", disabilities: "disability", accessibility: "disability",
  job: "placements", jobs: "placements", hire: "placements", hiring: "placements", hired: "placements", employment: "placements", employed: "placements", placement: "placements", placed: "placements", recruited: "placements", recruitment: "placements",
  web: "website", site: "website", traffic: "website", views: "website", pageviews: "website", visitors: "website", visits: "website", analytics: "website",
  member: "members", membership: "members", train: "training", trainings: "training", workshop: "training", workshops: "training", session: "training", sessions: "training", course: "training", courses: "training",
  partner: "partners", partnership: "partners", partnerships: "partners", report: "knowledge", reports: "knowledge", publication: "knowledge", publications: "knowledge", toolkit: "knowledge", download: "knowledge", downloads: "knowledge",
  kpi: "targets", kpis: "targets", goal: "targets", goals: "targets", target: "targets", female: "gender", women: "gender", men: "gender", male: "gender", phone: "mobile", phones: "mobile", policy: "advocacy", government: "advocacy",
};

const canon = (word: string) => SYNONYMS[word] ?? SYNONYMS[word.replace(/s$/, "")] ?? word;

/** Prefix match, or one typo on a word of five letters or more. */
function near(a: string, b: string) {
  if (a === b || (a.length >= 3 && b.startsWith(a))) return true;
  if (a.length < 5 || Math.abs(a.length - b.length) > 1) return false;
  let [i, j, edits] = [0, 0, 0];
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++;
      j++;
      continue;
    }
    if (++edits > 1) return false;
    if (a.length > b.length) i++;
    else if (b.length > a.length) j++;
    else {
      i++;
      j++;
    }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}

const INDEX = (
  [
    ["Active members", "Headline indicators", "headline", "active members growth"],
    ["Members over time", "Dashboard, trends", "dashboard", "members new joined growth trend"],
    ["New members by month", "Dashboard, trends", "dashboard", "members new joined month trend"],
    ["Events by month", "Dashboard, trends", "dashboard", "events training sessions month trend"],
    ["Participants by month", "Dashboard, trends", "dashboard", "participants training reach month trend"],
    ["Participants by sector", "Dashboard, breakdowns", "dashboard", "participants sector"],
    ["Members by region", "Dashboard, breakdowns", "dashboard", "members region county nairobi coast rift western nyanza central eastern"],
    ["Members by member type", "Dashboard, breakdowns", "dashboard", "members type employer enterprise sme public"],
    ["Commitments by inclusion category", "Dashboard, breakdowns", "dashboard", "commitments inclusion category recruitment accommodation accessible policy awareness"],
    ["Members by sector", "1, Membership", "membership", "members sector financial manufacturing ict hospitality health"],
    ["Event attendance and newsletter", "1, Membership", "membership", "attendance events newsletter subscribers engagement"],
    ["Participants by quarter", "2, Training", "training", "training participants quarter reach"],
    ["Participants by profile", "2, Training", "training", "gender disability participant profile"],
    ["Recent trainings and events", "2, Training", "training", "training events satisfaction"],
    ["Persons with disabilities recruited", "3, Inclusion", "inclusion", "disability placements retained promoted"],
    ["Inclusion commitments by sector", "3, Inclusion", "inclusion", "commitments employers policies inclusion sector"],
    ["Workplace adjustments", "3, Inclusion", "inclusion", "adjustments accommodation disability"],
    ["Progress against workplan", "4, Workplan", "workplan", "workplan indicators targets progress status behind risk placements"],
    ["Advocacy highlights", "5, Advocacy", "advocacy", "advocacy engagements"],
    ["Partnerships", "5, Advocacy", "advocacy", "partners"],
    ["Knowledge products", "5, Advocacy", "advocacy", "knowledge"],
    ["Visits over time", "6, Website", "website", "website"],
    ["Traffic sources and devices", "6, Website", "website", "website sources search social referral devices mobile desktop"],
    ["How this report is used", "Dashboard", "dashboard", "dashboard report usage analytics filters tables downloads most read"],
    ["Learning and insights", "Learning", "learning", "learning insights lessons challenges next"],
  ] as const
).map(([title, section, target, keywords]) => ({
  title,
  section,
  target,
  words: normalise(`${title} ${keywords}`).split(" ").map(canon),
}));

export function ReportSearch({ onGo }: { onGo: (target: AreaId | "headline" | "dashboard" | "learning") => void }) {
  const id = useId();
  const [query, setQuery] = useState("");

  const typed = normalise(query).split(" ").filter((word) => word.length > 1);
  const terms = typed.map(canon);
  const results = typed.length
    ? INDEX.map((item) => ({ item, score: terms.filter((t) => item.words.some((w) => near(t, w))).length }))
        .filter((r) => r.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 6)
        .map((r) => r.item)
    : [];
  const reread = terms.some((term, index) => term !== typed[index]);

  return (
    <div role="search" className="report-search relative w-full sm:w-80">
      <label htmlFor={id} className="sr-only">
        Search this report
      </label>
      <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-[0.8125rem] size-[1.125rem] text-[var(--brand-text)]" />
      <input
        id={id}
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Escape") setQuery("");
        }}
        placeholder="Search, e.g. PWD jobs"
        aria-describedby={`${id}-hint`}
        className="min-h-11 w-full rounded-full border border-[var(--input)] bg-[var(--card)] pl-11 pr-4 text-base"
      />
      <span id={`${id}-hint`} className="sr-only">
        Abbreviations, plurals and small typos are fine. Results follow this field.
      </span>
      <div
        className={
          typed.length
            ? "absolute right-0 top-[3.25rem] z-20 w-[23.75rem] max-w-[calc(100vw-2rem)] rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--popover)] p-2.5 shadow-[var(--shadow-lift)]"
            : ""
        }
      >
        <p role="status" className={typed.length ? "mx-2 mb-2 mt-1 text-sm text-[var(--muted-foreground)]" : "sr-only"}>
          {!typed.length
            ? ""
            : results.length
              ? `${results.length} ${results.length === 1 ? "match" : "matches"}${reread ? `, reading as “${terms.join(" ")}”` : ""}`
              : `No matches for “${query.trim()}”. Try members, training, disability, workplan, advocacy or website.`}
        </p>
        {results.length ? (
          <ul className="flex flex-col gap-0.5">
            {results.map((result) => (
              <li key={result.title}>
                <a
                  href={`#${result.target}`}
                  onClick={() => {
                    onGo(result.target);
                    setQuery("");
                  }}
                  className="flex min-h-12 flex-col justify-center rounded-[var(--radius-tile)] px-3 py-2 hover:bg-[var(--report-tile)]"
                >
                  <span className="font-bold">{result.title}</span>
                  <span className="text-sm text-[var(--muted-foreground)]">{result.section}</span>
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}
