/**
 * Sample data for the Impact and Learning report.
 *
 * Nothing here is real KBDN data. It shows the shape of the report; in the
 * delivered site these rows come from the CMS. Totals reconcile on purpose:
 * sectors, regions and member types each sum to active members, and months sum
 * to quarters, participants, events and visits.
 */

export type StatusKey = "On track" | "At risk" | "Behind";

export const MONTHS = [
  { month: "Jul", total: 312, fresh: 10, visits: 2000, unique: 1400, events: 3, people: 140 },
  { month: "Aug", total: 320, fresh: 12, visits: 2200, unique: 1550, events: 3, people: 150 },
  { month: "Sep", total: 328, fresh: 11, visits: 2100, unique: 1500, events: 3, people: 130 },
  { month: "Oct", total: 336, fresh: 13, visits: 2300, unique: 1650, events: 4, people: 165 },
  { month: "Nov", total: 345, fresh: 14, visits: 2500, unique: 1750, events: 4, people: 190 },
  { month: "Dec", total: 351, fresh: 9, visits: 2000, unique: 1400, events: 3, people: 160 },
  { month: "Jan", total: 360, fresh: 13, visits: 2600, unique: 1800, events: 2, people: 130 },
  { month: "Feb", total: 370, fresh: 15, visits: 2800, unique: 2000, events: 2, people: 150 },
  { month: "Mar", total: 377, fresh: 10, visits: 2400, unique: 1700, events: 1, people: 100 },
  { month: "Apr", total: 392, fresh: 18, visits: 3100, unique: 2200, events: 4, people: 180 },
  { month: "May", total: 408, fresh: 21, visits: 3500, unique: 2450, events: 4, people: 200 },
  { month: "Jun", total: 428, fresh: 25, visits: 3800, unique: 2700, events: 5, people: 260 },
];

export const PERIODS = [
  { id: "all", label: "July 2025 to June 2026", from: 0, to: 12 },
  { id: "q1", label: "Q1, July to September 2025", from: 0, to: 3 },
  { id: "q2", label: "Q2, October to December 2025", from: 3, to: 6 },
  { id: "q3", label: "Q3, January to March 2026", from: 6, to: 9 },
  { id: "q4", label: "Q4, April to June 2026", from: 9, to: 12 },
] as const;

export const ACTIVE_DESCRIPTION = "Member organisations active in the last 12 months.";

export const KPIS = [
  { id: "new", label: "New members this period", description: "Organisations that joined in the period.", value: "171", delta: 12.4, pct: 100, target: "107% of target (160)" },
  { id: "events", label: "Trainings and events held", description: "Sessions the network ran, online and in person.", value: "38", delta: 5.6, pct: 95, target: "95% of target (40)" },
  { id: "people", label: "Participants reached", description: "People attending, counted once per event.", value: "1,955", delta: 14.2, pct: 98, target: "98% of target (2,000)" },
  { id: "commitments", label: "Employer inclusion commitments", description: "Written pledges by employers to change a practice.", value: "68", delta: -3.1, pct: 85, target: "85% of target (80)" },
  { id: "visits", label: "Website visits", description: "Sessions on this site, where the visitor consented.", value: "31,300", delta: 18.6, pct: 100, target: "104% of target (30,000)" },
];

export const SECTORS = ["Financial services", "Manufacturing", "ICT and telecoms", "Hospitality", "Health", "Other"];

export const MEMBERS_BY_SECTOR = [
  { label: "Financial services", value: 92, token: "--data-1" },
  { label: "Manufacturing", value: 78, token: "--data-2" },
  { label: "Other", value: 74, token: "--data-4" },
  { label: "ICT and telecoms", value: 71, token: "--data-3" },
  { label: "Hospitality", value: 59, token: "--data-4" },
  { label: "Health", value: 54, token: "--data-4" },
];

export const MEMBERS_BY_REGION = [
  { label: "Nairobi", value: 214 },
  { label: "Coast", value: 58 },
  { label: "Rift Valley", value: 52 },
  { label: "Central", value: 48 },
  { label: "Western and Nyanza", value: 34 },
  { label: "Eastern and North Eastern", value: 22 },
];

export const MEMBERS_BY_TYPE = [
  { label: "Large employer", value: 168 },
  { label: "Small or medium enterprise", value: 142 },
  { label: "Disability organisation", value: 46 },
  { label: "Public sector body", value: 38 },
  { label: "Development partner", value: 34 },
];

/** What a commitment changes. The categories are indicative, to agree with KBDN. */
export const COMMITMENTS_BY_CATEGORY = [
  { label: "Inclusive recruitment", value: 22 },
  { label: "Reasonable accommodation", value: 15 },
  { label: "Accessible workplaces", value: 13 },
  { label: "Inclusion policy", value: 10 },
  { label: "Disability awareness", value: 8 },
];

export const COMMITMENTS_BY_QUARTER = [14, 16, 12, 26];

export const COMMITMENTS = [
  { label: "Financial services", value: 18, token: "--data-1" },
  { label: "Manufacturing", value: 14, token: "--data-2" },
  { label: "ICT and telecoms", value: 12, token: "--data-3" },
  { label: "Hospitality", value: 9, token: "--data-4" },
  { label: "Health", value: 8, token: "--data-5" },
  { label: "Other", value: 7, token: "--data-6" },
];

export const ENGAGEMENT = [
  { label: "Event attendance rate", value: "72%", note: "Registered members who attended" },
  { label: "Members active in last 12 months", value: "64%", note: "Attended, downloaded or contributed" },
  { label: "Resource downloads per member", value: "3.4", note: "Average in period" },
  { label: "Newsletter subscribers", value: "2,184", note: "Total, up 6% in period" },
];

export const QUARTERS = [
  { quarter: "Q1", people: 420, sessions: 9 },
  { quarter: "Q2", people: 515, sessions: 11 },
  { quarter: "Q3", people: 380, sessions: 5 },
  { quarter: "Q4", people: 640, sessions: 13 },
];

export const PROFILES = [
  { title: "By gender", parts: [["Women", 54], ["Men", 44], ["Other or not stated", 2]] },
  { title: "By disability status", parts: [["Persons with disabilities", 38], ["Without disabilities", 57], ["Not stated", 5]] },
  { title: "By participant type", parts: [["Member staff", 61], ["Non-member", 31], ["Other", 8]] },
] as const;

export const TRAININGS = [
  { title: "Inclusive recruitment masterclass", date: "12 Jun 2026", format: "In person", people: 64, score: "4.7" },
  { title: "Reasonable accommodation clinic", date: "29 May 2026", format: "Online", people: 112, score: "4.5" },
  { title: "Accessible digital content workshop", date: "15 May 2026", format: "Online", people: 87, score: "4.6" },
  { title: "Disability confidence for HR leads", date: "3 May 2026", format: "In person", people: 41, score: "4.8" },
];

export const INCLUSION = [
  { label: "Employers with inclusion policies", value: "27", note: "Adopted with KBDN support" },
  { label: "Persons with disabilities recruited", value: "146", note: "Reported by member employers" },
  { label: "Retained or promoted", value: "63", note: "Reported by member employers" },
  { label: "Workplace adjustments made", value: "89", note: "Reasonable accommodation cases" },
];

export const WORKPLAN: { name: string; base: string; target: string; actual: string; pct: number; status: StatusKey }[] = [
  { name: "Member organisations recruited", base: "250", target: "450", actual: "428", pct: 95, status: "On track" },
  { name: "Employers adopting inclusion policies", base: "12", target: "35", actual: "27", pct: 77, status: "At risk" },
  { name: "People trained on disability inclusion", base: "900", target: "2,000", actual: "1,955", pct: 98, status: "On track" },
  { name: "Persons with disabilities placed in jobs", base: "60", target: "250", actual: "146", pct: 58, status: "Behind" },
  { name: "Knowledge products published", base: "4", target: "12", actual: "9", pct: 75, status: "At risk" },
  { name: "Policy engagements held", base: "3", target: "10", actual: "9", pct: 90, status: "On track" },
];

export const ADVOCACY = [
  { title: "Employer roundtable on inclusive hiring", meta: "Jun 2026 · Private sector forum · 3 new employer pledges" },
  { title: "Input to county disability inclusion plan", meta: "May 2026 · County government · Recommendations adopted" },
  { title: "Accessibility standards consultation", meta: "Apr 2026 · Standards body · Submission accepted" },
];

export const PARTNERS = [
  { label: "Private sector", value: 42, token: "--data-2" },
  { label: "Disability organisations", value: 18, token: "--data-3" },
  { label: "Government", value: 12, token: "--data-1" },
  { label: "Development partners", value: 9, token: "--data-4" },
];

export const KNOWLEDGE = [
  { title: "Inclusive hiring toolkit", downloads: "1,940" },
  { title: "Reasonable accommodation guide", downloads: "1,310" },
  { title: "Accessible workplaces checklist", downloads: "860" },
];

export const WEB = [
  { label: "Visits", value: "31,300", delta: 18.6 },
  { label: "Unique visitors", value: "22,100", delta: 15.2 },
  { label: "Average engagement time", value: "2m 14s", delta: 8.0 },
  { label: "Resource downloads", value: "4,820", delta: 21.0 },
];

export const TOP_PAGES = [
  { title: "Home", views: "9,420 views" },
  { title: "Membership", views: "4,110 views" },
  { title: "Events", views: "2,870 views" },
  { title: "About", views: "2,310 views" },
  { title: "Inclusive hiring toolkit", views: "1,940 downloads" },
];

export const TRAFFIC = [
  { label: "Search", value: 46 },
  { label: "Direct", value: 28 },
  { label: "Social", value: 17 },
  { label: "Referral or email", value: 9 },
];

export const DEVICES = [
  { label: "Mobile", value: 64, token: "--data-2" },
  { label: "Desktop", value: 31, token: "--data-5" },
  { label: "Tablet", value: 5, token: "--highlight" },
];

/**
 * Invented, like everything here: the site runs no tracking. It shows what the
 * report could say about its own use once an analytics tool is approved.
 */
export const REPORT_VIEWS = 1860;

export const REPORT_ACTIONS = [
  { label: "Filters applied", value: 620 },
  { label: "Charts viewed as tables", value: 410 },
  { label: "Searches of the report", value: 340 },
  { label: "Single chart CSVs downloaded", value: 265 },
  { label: "Full report CSVs downloaded", value: 180 },
];

export const AREA_READS = [
  { label: "Membership", value: 27 },
  { label: "Workplan", value: 22 },
  { label: "Inclusion", value: 19 },
  { label: "Training", value: 15 },
  { label: "Advocacy", value: 10 },
  { label: "Website", value: 7 },
];

const IN_RESOURCES = { href: "/resources", label: "Find learning briefs in Resources" };

export const LEARNING = [
  {
    kind: "Sample lesson",
    tag: "What is working",
    tone: "good",
    title: "Peer clinics speed up policy adoption",
    text: "Employers who joined a peer clinic adopted an inclusion policy about twice as fast as those who did not.",
    link: IN_RESOURCES,
    indicator: { label: "Employers adopting inclusion policies", target: "workplan" },
  },
  {
    kind: "Sample lesson",
    tag: "Challenges",
    tone: "bad",
    title: "Recruitment data arrives late",
    text: "Most member employers report placements only at year end, which hides progress during the year.",
    link: IN_RESOURCES,
    indicator: { label: "Persons with disabilities placed in jobs", target: "workplan" },
  },
  {
    kind: "Sample lesson",
    tag: "What we will do next",
    tone: "next",
    title: "Quarterly employer check-ins",
    text: "A short quarterly form will let members report hires and adjustments as they happen.",
    link: IN_RESOURCES,
    indicator: { label: "Persons with disabilities recruited", target: "inclusion" },
  },
  {
    kind: "Sample learning brief",
    tag: "What is working",
    tone: "good",
    title: "Most workplace adjustments are small",
    text: "Flexible hours, screen-reader-friendly tools and moved desks made up most of the adjustments members reported.",
    link: IN_RESOURCES,
    indicator: { label: "Workplace adjustments made", target: "inclusion" },
  },
  {
    kind: "Sample impact story",
    tag: "What changed",
    tone: "good",
    title: "A hiring panel rethinks its interviews",
    text: "After a KBDN masterclass, one invented member employer began offering interview formats on request, then wrote the change into its pledge.",
    link: { href: "/news", label: "Read more stories in News" },
    indicator: { label: "Employer inclusion commitments", target: "headline" },
  },
] as const;

export const DEFINITIONS = [
  { term: "Active member", text: "A member organisation that attended, downloaded or contributed in the last 12 months. Source: secretariat membership records." },
  { term: "Participant", text: "A person attending a training or event, counted once per event. Source: attendance sheets." },
  { term: "Inclusion commitment", text: "A written pledge by an employer to change a named practice. Source: member pledge forms." },
  { term: "Person placed in a job", text: "A hire reported by a member employer, in total and never by name. Source: employer returns." },
  { term: "Region", text: "Where a member organisation has its main office. The groupings are indicative, to agree with KBDN. Source: secretariat membership records." },
  { term: "Inclusion category", text: "The practice an employer's commitment changes. It describes workplaces, never the people in them. Source: member pledge forms." },
  { term: "Filtered figures", text: "In this sample, a filtered figure is its total multiplied by that group's share of members and rounded. The live report would count real records." },
  { term: "Knowledge product", text: "A toolkit, guide or checklist published in the resource library. Source: the library itself." },
  { term: "Report use", text: "How often this report is opened and its tools are used, counted in total and never per person. Sample figures: nothing is tracked yet." },
  { term: "Website visit", text: "A session on this site, measured only where a visitor has consented. Source: site analytics." },
];

export interface ReportFilters {
  period: (typeof PERIODS)[number]["id"];
  sector: string;
  region: string;
  memberType: string;
}

const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);

/** Split a whole number by weight so the parts still add up to it. */
function apportion<Row extends { label: string; value: number }>(total: number, rows: readonly Row[]): Row[] {
  const whole = sum(rows.map((row) => row.value));
  const exact = rows.map((row) => (total * row.value) / whole);
  const parts = exact.map(Math.floor);
  const spare = total - sum(parts);
  [...exact.keys()]
    .sort((a, b) => exact[b] - parts[b] - (exact[a] - parts[a]))
    .slice(0, spare)
    .forEach((index) => parts[index]++);
  return rows.map((row, index) => ({ ...row, value: parts[index] }));
}

/** A picked row holds the whole filtered total; otherwise the total is split. */
const breakdown = <Row extends { label: string; value: number }>(total: number, rows: readonly Row[], picked: string) =>
  picked === "all" ? apportion(total, rows) : rows.filter((row) => row.label === picked).map((row) => ({ ...row, value: total }));

const shareOf = (rows: readonly { label: string; value: number }[], picked: string) =>
  picked === "all" ? 1 : (rows.find((row) => row.label === picked)?.value ?? 0) / sum(rows.map((row) => row.value));

/**
 * Every chart's figures for one set of filters. Nothing here holds member-level
 * records, so a category scales by its share of members. Website, partner and
 * report-use figures have no member category and follow the period alone.
 */
export function reportView({ period, sector, region, memberType }: ReportFilters) {
  const range = PERIODS.find((p) => p.id === period) ?? PERIODS[0];
  const share = shareOf(MEMBERS_BY_SECTOR, sector) * shareOf(MEMBERS_BY_REGION, region) * shareOf(MEMBERS_BY_TYPE, memberType);
  const scale = (value: number) => Math.round(value * share);
  const scaled = MONTHS.map((m) => ({ ...m, total: scale(m.total), fresh: scale(m.fresh), events: scale(m.events), people: scale(m.people) }));
  const months = scaled.slice(range.from, range.to);
  const quarters = QUARTERS.map((q, index) => ({
    index,
    quarter: q.quarter,
    people: sum(scaled.slice(index * 3, index * 3 + 3).map((m) => m.people)),
    sessions: sum(scaled.slice(index * 3, index * 3 + 3).map((m) => m.events)),
  })).filter((q) => q.index * 3 >= range.from && q.index * 3 < range.to);
  const commitments = scale(sum(COMMITMENTS_BY_QUARTER.slice(range.from / 3, range.to / 3)));
  const people = sum(months.map((m) => m.people));
  const active = months[months.length - 1].total;
  const visits = sum(months.map((m) => m.visits));
  const visitShare = visits / sum(MONTHS.map((m) => m.visits));
  const partners = Math.round((81 * MONTHS[range.to - 1].total) / 428);
  const views = Math.round(REPORT_VIEWS * visitShare);

  return {
    months,
    quarters,
    active,
    first: months[0].total,
    fresh: sum(months.map((m) => m.fresh)),
    events: sum(months.map((m) => m.events)),
    people,
    commitments,
    visits,
    views,
    membersBySector: breakdown(active, MEMBERS_BY_SECTOR, sector),
    membersByRegion: breakdown(active, MEMBERS_BY_REGION, region),
    membersByType: breakdown(active, MEMBERS_BY_TYPE, memberType),
    peopleBySector: breakdown(people, MEMBERS_BY_SECTOR, sector),
    commitmentsBySector: breakdown(commitments, COMMITMENTS, sector),
    commitmentsByCategory: apportion(commitments, COMMITMENTS_BY_CATEGORY),
    profiles: PROFILES.map((profile) => ({
      title: profile.title,
      parts: apportion(people, profile.parts.map(([label, value]) => ({ label: label as string, value: value as number }))).map((part, index) => ({ ...part, pct: profile.parts[index][1] as number })),
    })),
    partners: apportion(partners, PARTNERS),
    partnerTotal: partners,
    actions: REPORT_ACTIONS.map((a) => ({ ...a, value: Math.round(a.value * visitShare) })),
    reads: apportion(views, AREA_READS).map((row, index) => ({ ...row, pct: AREA_READS[index].value })),
  };
}

/** Every figure on the page in one long table, for the full download. */
export function fullReportRows(): (string | number)[][] {
  const rows: (string | number)[][] = [];
  const add = (section: string, figure: string, item: string, measure: string, value: string | number) =>
    rows.push([section, figure, item, measure, value]);

  add("Headline indicators", "Active members", "Active members", "Value", 428);
  add("Headline indicators", "Active members", "Active members", "Target", 450);
  KPIS.forEach((k) => {
    add("Headline indicators", k.label, k.label, "Value", k.value);
    add("Headline indicators", k.label, k.label, "Change on previous period (%)", k.delta);
    add("Headline indicators", k.label, k.label, "Against target", k.target);
  });
  MONTHS.forEach((m) => {
    add("Membership", "Members over time", m.month, "Total members", m.total);
    add("Membership", "Members over time", m.month, "New members", m.fresh);
    add("Website", "Visits over time", m.month, "Visits", m.visits);
    add("Website", "Visits over time", m.month, "Unique visitors", m.unique);
  });
  MONTHS.forEach((m) => {
    add("Dashboard", "Events by month", m.month, "Trainings and events", m.events);
    add("Dashboard", "Participants by month", m.month, "Participants", m.people);
  });
  MEMBERS_BY_SECTOR.forEach((s) => add("Membership", "Members by sector", s.label, "Members", s.value));
  apportion(1955, MEMBERS_BY_SECTOR).forEach((s) => add("Dashboard", "Participants by sector", s.label, "Participants", s.value));
  MEMBERS_BY_REGION.forEach((r) => add("Dashboard", "Members by region", r.label, "Members", r.value));
  MEMBERS_BY_TYPE.forEach((t) => add("Dashboard", "Members by member type", t.label, "Members", t.value));
  COMMITMENTS_BY_CATEGORY.forEach((c) => add("Dashboard", "Commitments by inclusion category", c.label, "Commitments", c.value));
  ENGAGEMENT.forEach((e) => add("Membership", "Engagement", e.label, "Value", e.value));
  QUARTERS.forEach((q) => {
    add("Training", "Participants by quarter", q.quarter, "Participants", q.people);
    add("Training", "Participants by quarter", q.quarter, "Sessions", q.sessions);
  });
  PROFILES.forEach((p) => p.parts.forEach(([label, pct]) => add("Training", `Participants ${p.title.toLowerCase()}`, label, "Share (%)", pct)));
  TRAININGS.forEach((t) => {
    add("Training", "Recent trainings and events", t.title, "Participants", t.people);
    add("Training", "Recent trainings and events", t.title, "Satisfaction out of 5", t.score);
  });
  INCLUSION.forEach((i) => add("Inclusion", "Achievements", i.label, "Value", i.value));
  COMMITMENTS.forEach((c) => add("Inclusion", "Commitments by sector", c.label, "Commitments", c.value));
  WORKPLAN.forEach((w) => {
    add("Workplan", w.name, w.name, "Baseline", w.base);
    add("Workplan", w.name, w.name, "Target", w.target);
    add("Workplan", w.name, w.name, "Actual", w.actual);
    add("Workplan", w.name, w.name, "Progress (%)", w.pct);
    add("Workplan", w.name, w.name, "Status", w.status);
  });
  PARTNERS.forEach((p) => add("Advocacy", "Partnerships", p.label, "Partners", p.value));
  KNOWLEDGE.forEach((k) => add("Advocacy", "Knowledge products", k.title, "Downloads", k.downloads));
  WEB.forEach((w) => add("Website", "Website analytics", w.label, "Value", w.value));
  TOP_PAGES.forEach((p) => add("Website", "Top pages and downloads", p.title, "Count", p.views));
  TRAFFIC.forEach((t) => add("Website", "Traffic sources", t.label, "Share (%)", t.value));
  DEVICES.forEach((d) => add("Website", "Devices", d.label, "Share (%)", d.value));
  add("Dashboard", "How this report is used", "Report views", "Count", REPORT_VIEWS);
  REPORT_ACTIONS.forEach((a) => add("Dashboard", "How this report is used", a.label, "Count", a.value));
  AREA_READS.forEach((a) => add("Dashboard", "Most-read impact areas", a.label, "Share (%)", a.value));
  return rows;
}

export const FULL_REPORT_HEADERS = ["Section", "Figure", "Item", "Measure", "Value"];
