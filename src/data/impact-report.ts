/**
 * Sample data for the Impact and Learning report.
 *
 * Nothing here is real KBDN data. It shows the shape of the report; in the
 * delivered site these rows come from the CMS. Totals reconcile on purpose:
 * sectors sum to active members, quarters to participants, months to visits.
 */

export type StatusKey = "On track" | "At risk" | "Behind";

export const MONTHS = [
  { month: "Jan", total: 312, fresh: 18, visits: 3100, unique: 2200 },
  { month: "Feb", total: 330, fresh: 22, visits: 3600, unique: 2500 },
  { month: "Mar", total: 341, fresh: 15, visits: 2900, unique: 2000 },
  { month: "Apr", total: 358, fresh: 24, visits: 4200, unique: 3000 },
  { month: "May", total: 372, fresh: 19, visits: 3800, unique: 2600 },
  { month: "Jun", total: 390, fresh: 27, visits: 4600, unique: 3300 },
  { month: "Jul", total: 401, fresh: 16, visits: 4100, unique: 2900 },
  { month: "Aug", total: 428, fresh: 30, visits: 5000, unique: 3600 },
];

export const KPIS = [
  { id: "new", label: "New members this period", value: "171", delta: 12.4, pct: 100, target: "107% of target (160)" },
  { id: "events", label: "Trainings and events held", value: "38", delta: 5.6, pct: 95, target: "95% of target (40)" },
  { id: "people", label: "Participants reached", value: "1,955", delta: 14.2, pct: 98, target: "98% of target (2,000)" },
  { id: "commitments", label: "Employer inclusion commitments", value: "68", delta: -3.1, pct: 85, target: "85% of target (80)" },
  { id: "visits", label: "Website visits", value: "31,300", delta: 18.6, pct: 100, target: "104% of target (30,000)" },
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
  { title: "Inclusive recruitment masterclass", date: "12 Aug 2026", format: "In person", people: 64, score: "4.7" },
  { title: "Reasonable accommodation clinic", date: "29 Jul 2026", format: "Online", people: 112, score: "4.5" },
  { title: "Accessible digital content workshop", date: "15 Jul 2026", format: "Online", people: 87, score: "4.6" },
  { title: "Disability confidence for HR leads", date: "3 Jul 2026", format: "In person", people: 41, score: "4.8" },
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
  { title: "Employer roundtable on inclusive hiring", meta: "Aug 2026 · Private sector forum · 3 new employer pledges" },
  { title: "Input to county disability inclusion plan", meta: "Jul 2026 · County government · Recommendations adopted" },
  { title: "Accessibility standards consultation", meta: "Jun 2026 · Standards body · Submission accepted" },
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

export const LEARNING = [
  {
    tag: "What is working",
    tone: "good",
    title: "Peer clinics speed up policy adoption",
    text: "Employers who joined a peer clinic adopted an inclusion policy about twice as fast as those who did not.",
  },
  {
    tag: "Challenges",
    tone: "bad",
    title: "Recruitment data arrives late",
    text: "Most member employers report placements only at year end, which hides progress during the year.",
  },
  {
    tag: "What we will do next",
    tone: "next",
    title: "Quarterly employer check-ins",
    text: "A short quarterly form will let members report hires and adjustments as they happen.",
  },
] as const;

export const DEFINITIONS = [
  { term: "Active member", text: "A member organisation that attended, downloaded or contributed in the last 12 months. Source: secretariat membership records." },
  { term: "Participant", text: "A person attending a training or event, counted once per event. Source: attendance sheets." },
  { term: "Inclusion commitment", text: "A written pledge by an employer to change a named practice. Source: member pledge forms." },
  { term: "Person placed in a job", text: "A hire reported by a member employer, in total and never by name. Source: employer returns." },
  { term: "Knowledge product", text: "A toolkit, guide or checklist published in the resource library. Source: the library itself." },
  { term: "Website visit", text: "A session on this site, measured only where a visitor has consented. Source: site analytics." },
];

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
  MEMBERS_BY_SECTOR.forEach((s) => add("Membership", "Members by sector", s.label, "Members", s.value));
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
  return rows;
}

export const FULL_REPORT_HEADERS = ["Section", "Figure", "Item", "Measure", "Value"];
