/**
 * The site search index, built from the same data modules the pages render,
 * so a resource, article or event added there is searchable without a second
 * list to keep in step. Plain module: server pages import it as data.
 */
import { EVENTS, NEWS, RESOURCES } from "@/data/content";
import { DEFINITIONS } from "@/data/impact-report";
import { CASE_STUDIES, INCLUSION_TERMS, OPPORTUNITIES, PARTNERS } from "@/data/more-content";
import { normalise } from "@/lib/search-match";
import { MORE_PAGES, NAV } from "@/lib/site";

export type SearchKind = "Page" | "Resource" | "News" | "Event" | "Case study" | "Opportunity" | "Partner" | "Glossary" | "Impact report";

export interface SearchEntry {
  title: string;
  href: string;
  kind: SearchKind;
  summary: string;
  /** Normalised title words, weighted above the rest. */
  titleWords: string[];
  /** Normalised words from the summary and keywords. */
  words: string[];
}

/** The glossary page builds its anchors with this, so search links land on the term. */
export const termSlug = (term: string) => term.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

const split = (text: string) => normalise(text).split(" ").filter(Boolean);

function entry(kind: SearchKind, title: string, href: string, summary: string, keywords = ""): SearchEntry {
  return { kind, title, href, summary, titleWords: split(title), words: split(`${summary} ${keywords}`) };
}

const IMPACT_AREAS = [
  ["Headline indicators", "headline", "The six figures the network reports on: members, training reach, placements, commitments and more.", "kpi indicators figures totals"],
  ["Dashboard: trends and breakdowns", "dashboard", "Members, events and participants over time, by sector, region and member type.", "charts trends sector region county"],
  ["Membership figures", "membership", "Members by sector, event attendance and newsletter subscribers.", "members sector attendance newsletter"],
  ["Training figures", "training", "Participants by quarter and by profile, and recent trainings with satisfaction scores.", "training participants workshops gender"],
  ["Inclusion figures", "inclusion", "Persons with disabilities recruited, inclusion commitments and workplace adjustments.", "placements jobs hiring recruitment adjustments accommodation"],
  ["Progress against the workplan", "workplan", "Each indicator against its baseline and target, with on-track, at-risk and behind status.", "targets kpi progress status"],
  ["Advocacy and partnerships", "advocacy", "Advocacy highlights, partnerships and knowledge products.", "policy government partners publications"],
  ["Website figures", "website", "Visits over time, traffic sources and devices.", "analytics traffic visitors mobile"],
  ["Learning and insights", "learning", "What the network learned this year, the challenges, and what comes next.", "lessons challenges"],
  ["How each figure is measured", "definitions", "Plain-language definitions for every indicator, and where each figure comes from.", "definitions methodology sources"],
] as const;

export const SEARCH_INDEX: SearchEntry[] = [
  ...[...NAV, ...MORE_PAGES]
    .filter((page) => page.href !== "/search")
    .map((page) => entry("Page", page.label, page.href, page.description)),
  ...RESOURCES.map((r) =>
    entry("Resource", r.title, `/resources/${r.id}`, r.summary, `${r.type} ${r.topics.join(" ")} ${r.audience} ${r.year} ${r.fileFormat}`),
  ),
  ...NEWS.map((n) => entry("News", n.title, `/news/${n.slug}`, n.summary, `${n.category} ${n.body.join(" ")}`)),
  ...EVENTS.map((e) =>
    entry("Event", e.title, `/events#${e.id}`, `${formatDate(e.date)}, ${e.venue}, ${e.format.toLowerCase()}. ${e.summary}`, e.accessibility.join(" ")),
  ),
  ...CASE_STUDIES.map((c) =>
    entry("Case study", c.title, `/our-work#${c.id}-title`, `${c.member}, ${c.sector}. ${c.result}`, `${c.challenge} ${c.change} ${c.learning}`),
  ),
  ...OPPORTUNITIES.map((o) =>
    entry("Opportunity", o.title, `/opportunities#${o.id}-title`, `${o.type} with ${o.employer}, ${o.region}. ${o.summary}`, `${o.workPattern} ${o.adjustments.join(" ")} ${o.applyBy.join(" ")}`),
  ),
  ...PARTNERS.map((p) => entry("Partner", p.name, "/partners", p.role, p.type)),
  ...[...INCLUSION_TERMS, ...DEFINITIONS].map((d) => entry("Glossary", d.term, `/glossary#${termSlug(d.term)}`, d.text)),
  ...IMPACT_AREAS.map(([title, id, summary, keywords]) => entry("Impact report", title, `/impact#${id}`, summary, keywords)),
];
