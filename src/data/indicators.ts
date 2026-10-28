/**
 * Indicative sample data for the Performance and Learning Dashboard.
 *
 * Nothing here is real KBDN data. It exists so the demo shows the shape of the
 * dashboard, the indicator set and the editor workflow. In the delivered site
 * these rows come from the CMS, entered on a form or imported from CSV.
 */

export type Period = "2024 Q1" | "2024 Q2" | "2024 Q3" | "2024 Q4" | "2025 Q1" | "2025 Q2" | "2025 Q3" | "2025 Q4" | "2026 Q1" | "2026 Q2" | "2026 Q3";

export const PERIODS: Period[] = [
  "2024 Q1", "2024 Q2", "2024 Q3", "2024 Q4",
  "2025 Q1", "2025 Q2", "2025 Q3", "2025 Q4",
  "2026 Q1", "2026 Q2", "2026 Q3",
];

export type IndicatorArea = "Membership" | "Engagement" | "Knowledge" | "Advocacy" | "Outcomes";

export interface HeadlineIndicator {
  id: string;
  area: IndicatorArea;
  label: string;
  /** One line explaining what the number counts, shown under the figure. */
  definition: string;
  value: number;
  previousValue: number;
  unit?: string;
}

export const HEADLINE_INDICATORS: HeadlineIndicator[] = [
  {
    id: "members",
    area: "Membership",
    label: "Member organisations",
    definition: "Employers and partner organisations signed to the KBDN charter",
    value: 86,
    previousValue: 74,
  },
  {
    id: "events",
    area: "Engagement",
    label: "Events and trainings held",
    definition: "Breakfast forums, workshops and employer trainings in the period",
    value: 34,
    previousValue: 27,
  },
  {
    id: "participants",
    area: "Engagement",
    label: "People reached",
    definition: "Attendees across all network events, counted once per event",
    value: 2140,
    previousValue: 1685,
  },
  {
    id: "resources",
    area: "Knowledge",
    label: "Resources published",
    definition: "Toolkits, guides, policy briefs and templates in the library",
    value: 48,
    previousValue: 39,
  },
];

export interface SeriesPoint {
  period: Period;
  value: number;
}

/** Cumulative member organisations at the end of each quarter. */
export const MEMBERSHIP_GROWTH: SeriesPoint[] = [
  { period: "2024 Q1", value: 38 },
  { period: "2024 Q2", value: 43 },
  { period: "2024 Q3", value: 47 },
  { period: "2024 Q4", value: 52 },
  { period: "2025 Q1", value: 58 },
  { period: "2025 Q2", value: 61 },
  { period: "2025 Q3", value: 67 },
  { period: "2025 Q4", value: 74 },
  { period: "2026 Q1", value: 78 },
  { period: "2026 Q2", value: 83 },
  { period: "2026 Q3", value: 86 },
];

/** People reached through network events, by quarter. */
export const PARTICIPANTS_BY_QUARTER: SeriesPoint[] = [
  { period: "2024 Q1", value: 120 },
  { period: "2024 Q2", value: 185 },
  { period: "2024 Q3", value: 160 },
  { period: "2024 Q4", value: 240 },
  { period: "2025 Q1", value: 210 },
  { period: "2025 Q2", value: 295 },
  { period: "2025 Q3", value: 265 },
  { period: "2025 Q4", value: 340 },
  { period: "2026 Q1", value: 310 },
  { period: "2026 Q2", value: 420 },
  { period: "2026 Q3", value: 395 },
];

export interface SectorRow {
  sector: string;
  members: number;
}

/** Member organisations by economic sector, most recent period. */
export const MEMBERS_BY_SECTOR: SectorRow[] = [
  { sector: "Financial services", members: 19 },
  { sector: "Telecommunications and ICT", members: 15 },
  { sector: "Manufacturing", members: 13 },
  { sector: "Hospitality and tourism", members: 11 },
  { sector: "Retail and distribution", members: 10 },
  { sector: "Agribusiness", members: 9 },
  { sector: "Health and education", members: 9 },
];

export interface CommitmentRow {
  year: string;
  commitments: number;
  outcomesReported: number;
}

/**
 * Employer commitments made against inclusion outcomes members have reported
 * back. The gap between the two is the point of the chart.
 */
export const COMMITMENTS_VS_OUTCOMES: CommitmentRow[] = [
  { year: "2022", commitments: 24, outcomesReported: 9 },
  { year: "2023", commitments: 38, outcomesReported: 17 },
  { year: "2024", commitments: 52, outcomesReported: 29 },
  { year: "2025", commitments: 67, outcomesReported: 44 },
  { year: "2026", commitments: 81, outcomesReported: 58 },
];

export interface LearningBrief {
  id: string;
  title: string;
  summary: string;
  relatedIndicator: string;
  published: string;
  readingMinutes: number;
}

export const LEARNING_BRIEFS: LearningBrief[] = [
  {
    id: "lb-07",
    title: "What moved employers from pledge to practice",
    summary:
      "Across 2025, members who named an internal accountable owner were roughly twice as likely to report an inclusion outcome as those who did not. The brief sets out what the owner role looked like in four member organisations.",
    relatedIndicator: "Employer commitments",
    published: "2026-09-18",
    readingMinutes: 6,
  },
  {
    id: "lb-06",
    title: "Why recruitment adverts still screen candidates out",
    summary:
      "A review of 60 member job adverts found physical-requirement wording that had no bearing on the role. Rewriting it is the cheapest inclusion change available to an employer.",
    relatedIndicator: "Inclusion outcomes",
    published: "2026-06-02",
    readingMinutes: 8,
  },
  {
    id: "lb-05",
    title: "Smaller employers need a shorter on-ramp",
    summary:
      "Members under 50 staff joined at half the rate of large employers. Where a one-page starter checklist replaced the full charter pack, sign-up conversations completed far more often.",
    relatedIndicator: "Membership growth",
    published: "2026-02-11",
    readingMinutes: 5,
  },
];
