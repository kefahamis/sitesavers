/**
 * Indicative sample content for the redesign demo.
 *
 * Member organisations below are invented. Real KBDN members are not named,
 * because a demonstration site must never imply that a real employer endorsed
 * it. In delivery these records live in the CMS as content types.
 */

export interface Member {
  id: string;
  name: string;
  sector: string;
  region: string;
  joined: string;
  /** Two-letter monogram used in place of a logo in the demo. */
  monogram: string;
  commitment: string;
}

export const MEMBERS: Member[] = [
  { id: "m1", name: "Tandaa Bank", sector: "Financial services", region: "Nairobi", joined: "2021", monogram: "TB", commitment: "Accessible branch audit completed across 42 branches." },
  { id: "m2", name: "Mara Telecom", sector: "Telecommunications and ICT", region: "Nairobi", joined: "2020", monogram: "MT", commitment: "Sign-language interpretation on all customer service channels." },
  { id: "m3", name: "Jengo Manufacturing", sector: "Manufacturing", region: "Mombasa", joined: "2022", monogram: "JM", commitment: "Reasonable-accommodation budget devolved to plant managers." },
  { id: "m4", name: "Rift Valley Agro", sector: "Agribusiness", region: "Nakuru", joined: "2023", monogram: "RA", commitment: "Recruitment adverts rewritten to remove unnecessary physical requirements." },
  { id: "m5", name: "Serena Coast Hotels", sector: "Hospitality and tourism", region: "Mombasa", joined: "2022", monogram: "SC", commitment: "Accessible-room standard adopted group-wide." },
  { id: "m6", name: "Zuri Retail Group", sector: "Retail and distribution", region: "Kisumu", joined: "2024", monogram: "ZR", commitment: "Supported-employment pathway for 30 roles a year." },
  { id: "m7", name: "Afya Health Partners", sector: "Health and education", region: "Nairobi", joined: "2023", monogram: "AH", commitment: "Disability-confident interview training for all hiring managers." },
  { id: "m8", name: "Pamoja Logistics", sector: "Retail and distribution", region: "Eldoret", joined: "2025", monogram: "PL", commitment: "Workplace adjustment request route published to all staff." },
  { id: "m9", name: "Kilimo Insurance", sector: "Financial services", region: "Nairobi", joined: "2021", monogram: "KI", commitment: "Accessible digital claims journey tested with disabled customers." },
];

export type ResourceType = "Toolkit" | "Report" | "Policy or legal" | "Guide" | "Template" | "Video";

export interface Resource {
  id: string;
  title: string;
  summary: string;
  type: ResourceType;
  topics: string[];
  audience: string;
  year: string;
  fileFormat: "PDF" | "DOCX" | "XLSX" | "Video";
  fileSize: string;
  featured?: boolean;
}

export const RESOURCES: Resource[] = [
  { id: "r1", title: "Disability-confident recruitment toolkit", summary: "A step-by-step pack for HR teams: advert wording, shortlisting, interview adjustments and onboarding, with templates you can adapt.", type: "Toolkit", topics: ["Recruitment", "HR practice"], audience: "HR and recruitment", year: "2026", fileFormat: "PDF", fileSize: "2.4 MB", featured: true },
  { id: "r2", title: "Reasonable accommodation: a manager's guide", summary: "What an accommodation request looks like, who decides, how to budget for it, and the eight adjustments members use most.", type: "Guide", topics: ["Accommodation", "Line management"], audience: "Line managers", year: "2026", fileFormat: "PDF", fileSize: "1.1 MB", featured: true },
  { id: "r3", title: "Persons with Disabilities Act: what employers must do", summary: "A plain-language summary of employer obligations under Kenyan law, with the sections quoted in full at the back.", type: "Policy or legal", topics: ["Law and policy"], audience: "Legal and compliance", year: "2025", fileFormat: "PDF", fileSize: "860 KB", featured: true },
  { id: "r4", title: "Accessible workplace audit checklist", summary: "A room-by-room checklist covering entrances, washrooms, signage, evacuation and digital systems. Scores and prints.", type: "Template", topics: ["Built environment", "Audit"], audience: "Facilities", year: "2025", fileFormat: "XLSX", fileSize: "240 KB" },
  { id: "r5", title: "State of disability inclusion in Kenyan workplaces 2026", summary: "The network's annual survey of member employers: hiring rates, retention, adjustment spending and what members say blocks progress.", type: "Report", topics: ["Research", "Benchmarking"], audience: "Leadership", year: "2026", fileFormat: "PDF", fileSize: "4.8 MB" },
  { id: "r6", title: "Writing job adverts that do not screen people out", summary: "Fifteen before-and-after examples taken from member adverts, with the wording that caused the problem marked up.", type: "Guide", topics: ["Recruitment"], audience: "HR and recruitment", year: "2024", fileFormat: "PDF", fileSize: "700 KB" },
  { id: "r7", title: "Inclusive communications: an editor's checklist", summary: "How to write alt text, caption video, structure documents and choose language that does not patronise.", type: "Toolkit", topics: ["Communications", "Digital accessibility"], audience: "Communications", year: "2026", fileFormat: "PDF", fileSize: "920 KB" },
  { id: "r8", title: "Supported employment: how three members started", summary: "A 12-minute recording of the member panel from the March breakfast forum, with captions and a transcript.", type: "Video", topics: ["Supported employment"], audience: "Leadership", year: "2026", fileFormat: "Video", fileSize: "12 min" },
  { id: "r9", title: "Board reporting template for inclusion metrics", summary: "A one-page board paper structure with the five indicators members found their boards actually asked about.", type: "Template", topics: ["Governance", "Benchmarking"], audience: "Leadership", year: "2025", fileFormat: "DOCX", fileSize: "180 KB" },
  { id: "r10", title: "Disability etiquette for frontline staff", summary: "A short guide for customer-facing teams, written with disabled colleagues rather than about them.", type: "Guide", topics: ["Customer service"], audience: "Frontline staff", year: "2024", fileFormat: "PDF", fileSize: "540 KB" },
];

export const RESOURCE_TOPICS = Array.from(new Set(RESOURCES.flatMap((r) => r.topics))).sort();
export const RESOURCE_TYPES: ResourceType[] = ["Toolkit", "Report", "Policy or legal", "Guide", "Template", "Video"];
export const RESOURCE_YEARS = Array.from(new Set(RESOURCES.map((r) => r.year))).sort().reverse();
export const RESOURCE_AUDIENCES = Array.from(new Set(RESOURCES.map((r) => r.audience))).sort();

export interface NetworkEvent {
  id: string;
  title: string;
  date: string;
  endDate?: string;
  venue: string;
  format: "In person" | "Online" | "Hybrid";
  summary: string;
  accessibility: string[];
  registrationOpen: boolean;
}

export const EVENTS: NetworkEvent[] = [
  {
    id: "e1",
    title: "HR leaders breakfast: making adjustments routine",
    date: "2026-11-19",
    venue: "Nairobi",
    format: "Hybrid",
    summary: "Four member employers walk through an adjustment request from the moment it is raised to the moment it is in place, including what it cost.",
    accessibility: ["Kenyan Sign Language interpretation", "Live captions", "Step-free venue", "Materials in advance"],
    registrationOpen: true,
  },
  {
    id: "e2",
    title: "Accessible recruitment clinic",
    date: "2026-12-03",
    venue: "Online",
    format: "Online",
    summary: "Bring a live job advert. We rewrite it with you and send back a marked-up version you can use the same week.",
    accessibility: ["Live captions", "Recording with transcript", "Screen-reader tested platform"],
    registrationOpen: true,
  },
  {
    id: "e3",
    title: "Charter signing and member induction",
    date: "2027-01-28",
    venue: "Nairobi",
    format: "In person",
    summary: "For employers joining the network. Covers the charter commitments, the self-assessment and what reporting looks like.",
    accessibility: ["Kenyan Sign Language interpretation", "Step-free venue", "Quiet room available"],
    registrationOpen: false,
  },
  {
    id: "e4",
    title: "Annual members' forum 2026",
    date: "2026-09-10",
    venue: "Nairobi",
    format: "Hybrid",
    summary: "The 2026 survey results, three member case studies and the network's priorities for the year ahead.",
    accessibility: ["Kenyan Sign Language interpretation", "Live captions", "Transcript published"],
    registrationOpen: false,
  },
];

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: "News" | "Member story" | "Policy" | "Press statement";
  summary: string;
  readingMinutes: number;
}

export const NEWS: NewsItem[] = [
  { id: "n1", title: "Eleven employers join the network in the third quarter", date: "2026-10-14", category: "News", summary: "The network passed 86 member organisations, with the strongest growth outside Nairobi for the first time.", readingMinutes: 3 },
  { id: "n2", title: "Zuri Retail on hiring 30 people into supported roles", date: "2026-10-02", category: "Member story", summary: "The retailer's head of people explains what it changed in its hiring process, and what it got wrong first.", readingMinutes: 7 },
  { id: "n3", title: "Submission on the draft employment regulations", date: "2026-09-21", category: "Policy", summary: "The network's response to the Ministry's consultation, focused on the practicality of the reporting threshold for smaller employers.", readingMinutes: 5 },
  { id: "n4", title: "Annual survey opens to member employers", date: "2026-09-04", category: "News", summary: "Members have until 30 November to return the 2026 survey. The questionnaire is shorter this year and can be completed in parts.", readingMinutes: 2 },
];
