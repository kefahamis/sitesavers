"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import {
  Accessibility,
  Activity,
  ArrowRight,
  BookOpen,
  BookOpenText,
  Briefcase,
  CalendarCheck,
  CalendarDays,
  ChartColumn,
  CircleAlert,
  CircleCheck,
  CircleDot,
  ClipboardList,
  Clock,
  Download,
  Eye,
  FileCheck,
  FileText,
  Globe,
  GraduationCap,
  Handshake,
  Info,
  Landmark,
  LayoutDashboard,
  Lightbulb,
  Mail,
  MapPin,
  Megaphone,
  Monitor,
  MousePointerClick,
  Search,
  Share2,
  Table2,
  TrendingUp,
  User,
  UserPlus,
  Users,
  Video,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

import { downloadCsv } from "@/components/charts/csv";
import { Button } from "@/components/ui/button";
import {
  ADVOCACY,
  COMMITMENTS,
  DEFINITIONS,
  DEVICES,
  ENGAGEMENT,
  FULL_REPORT_HEADERS,
  INCLUSION,
  KNOWLEDGE,
  KPIS,
  LEARNING,
  MEMBERS_BY_SECTOR,
  MONTHS,
  PARTNERS,
  PROFILES,
  QUARTERS,
  SECTORS,
  TOP_PAGES,
  TRAFFIC,
  TRAININGS,
  WEB,
  WORKPLAN,
  fullReportRows,
  type StatusKey,
} from "@/data/impact-report";
import { Donut, MembersChart, QuarterChart, VisitsChart } from "./report-charts";
import { AREAS, type AreaId } from "./report-nav";
import { ReportSearch } from "./report-search";
import { AreaHeading, Card, CardHeading, Delta, FactCard, Figure, Pill, ProgressBar, Swatch, TablesContext, Tile } from "./report-ui";
import { ReportUpdates } from "./report-updates";

const CSV_NAME = "kbdn-impact-fy2025-26.csv";

const STATUS: Record<StatusKey, { symbol: string; tone: "good" | "warn" | "bad"; bar: string }> = {
  "On track": { symbol: "✓", tone: "good", bar: "--data-2" },
  "At risk": { symbol: "!", tone: "warn", bar: "--status-warn-bar" },
  Behind: { symbol: "✕", tone: "bad", bar: "--highlight" },
};

const GLANCE: { icon: LucideIcon; tag: string; tone: "good" | "bad"; title: string; text: string; link: string; target: AreaId }[] = [
  { icon: Users, tag: "Near target", tone: "good", title: "Membership keeps growing", text: "428 active members, up 9.8% and at 95% of the 450 target.", link: "See membership", target: "membership" },
  { icon: GraduationCap, tag: "Strong", tone: "good", title: "Training reach is up", text: "1,955 people reached. Q4 was the busiest quarter, with 640.", link: "See training", target: "training" },
  { icon: CircleAlert, tag: "Needs attention", tone: "bad", title: "Job placements are behind", text: "146 of 250 planned placements so far (58% of target).", link: "See workplan", target: "workplan" },
  { icon: Globe, tag: "Above target", tone: "good", title: "Website beat its target", text: "31,300 visits, 104% of target. Most visitors use a phone.", link: "See website", target: "website" },
];

const KPI_ICONS: Record<string, LucideIcon> = { new: UserPlus, events: CalendarCheck, people: Users, commitments: Handshake, visits: Globe };
const ENGAGEMENT_ICONS = [CalendarCheck, Activity, Download, Mail];
const INCLUSION_ICONS = [FileCheck, Briefcase, TrendingUp, Wrench];
const WEB_ICONS = [Eye, User, Clock, Download];
const TRAFFIC_ICONS = [Search, MousePointerClick, Share2, Mail];
const ADVOCACY_ICONS = [Briefcase, Landmark, FileCheck];
const LEARNING_ICONS = { good: CircleCheck, bad: CircleAlert, next: ArrowRight };

const PERIODS = [
  { id: "all", label: "January to August 2026", from: 0, to: 8 },
  { id: "early", label: "January to April 2026", from: 0, to: 4 },
  { id: "late", label: "May to August 2026", from: 4, to: 8 },
] as const;

const SELECT =
  "min-h-11 w-full appearance-none rounded-[var(--radius-tile)] border border-[var(--input)] bg-[var(--report-field)] pl-11 pr-4 text-base font-semibold normal-case tracking-normal text-[var(--foreground)]";
const LABEL = "flex flex-[1_1_11.25rem] flex-col gap-2 pl-1 text-xs font-extrabold uppercase tracking-[0.06em] text-[var(--muted-foreground)]";

export function ImpactReport() {
  const [tables, setTables] = useState(false);
  const [guide, setGuide] = useState(true);
  const [downloaded, setDownloaded] = useState(false);
  const [status, setStatus] = useState<"all" | StatusKey>("all");
  const [period, setPeriod] = useState<(typeof PERIODS)[number]["id"]>("all");
  const [area, setArea] = useState<"all" | AreaId>("all");
  const [sector, setSector] = useState("all");
  const [active, setActive] = useState("overview");
  const headline = useRef<HTMLHeadingElement>(null);

  // Keep the sidebar in step with what is being read.
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("[data-report-section]");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-30% 0px -60% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [area]);

  /**
   * An in-page link must land even when the area filter has hidden its target.
   * Committing the DOM here means the browser's own jump, which runs after this
   * handler, finds the section.
   */
  function reveal(target: string) {
    flushSync(() => {
      if (area !== "all" && area !== target) setArea("all");
      setActive(target);
    });
  }

  const shows = (id: AreaId) => area === "all" || area === id;
  const range = PERIODS.find((p) => p.id === period) ?? PERIODS[0];
  const months = useMemo(() => MONTHS.slice(range.from, range.to), [range]);
  const firstMonth = months[0];
  const lastMonth = months[months.length - 1];
  const growth = Math.round(((lastMonth.total - firstMonth.total) / firstMonth.total) * 100);
  const topVisits = months.reduce((best, m) => (m.visits > best.visits ? m : best), months[0]);
  const sectorRows = sector === "all" ? MEMBERS_BY_SECTOR : MEMBERS_BY_SECTOR.filter((row) => row.label === sector);
  const pickedCommitment = COMMITMENTS.find((row) => row.label === sector);
  const pickedMembers = MEMBERS_BY_SECTOR.find((row) => row.label === sector);
  const filtered = period !== "all" || area !== "all" || sector !== "all";
  const shownWorkplan = status === "all" ? WORKPLAN : WORKPLAN.filter((row) => row.status === status);

  function downloadAll() {
    downloadCsv(CSV_NAME, FULL_REPORT_HEADERS, fullReportRows());
    setDownloaded(true);
  }

  const navItem = (id: string, label: string, Icon: LucideIcon, number?: number) => {
    const current = active === id;
    return (
      <a
        key={id}
        href={`#${id}`}
        onClick={() => reveal(id)}
        aria-current={current ? "location" : undefined}
        className={`relative flex min-h-11 items-center gap-3 rounded-[var(--radius-tile)] px-3 py-2 font-bold transition-colors duration-[var(--duration-fast)] ${
          current ? "bg-[var(--brand)] text-[var(--brand-foreground)]" : "hover:bg-[var(--report-tile)]"
        }`}
      >
        <Tile icon={Icon} tone={current ? "white" : "soft"} />
        <span className="min-w-0 flex-1">{label}</span>
        {number ? (
          <span aria-hidden="true" className={`text-xs font-extrabold ${current ? "" : "text-[var(--muted-foreground)]"}`}>
            0{number}
          </span>
        ) : null}
      </a>
    );
  };

  const navLabel = "mb-2 ml-3.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[var(--muted-foreground)]";

  return (
    <TablesContext.Provider value={tables}>
      <div className="impact-report mx-auto grid max-w-report gap-6 px-4 pb-16 pt-6 sm:px-6 lg:grid-cols-[16.5rem_minmax(0,1fr)] lg:items-start">
        {/* Sidebar */}
        <aside className="impact-report__sidebar flex flex-col gap-6 rounded-[var(--radius-card)] bg-[var(--card)] p-4 lg:pt-6">
          <nav aria-label="On this page" className="flex flex-col gap-5">
            <div className="flex flex-col gap-1">
              <p className={navLabel}>Report</p>
              {navItem("overview", "Overview", LayoutDashboard)}
            </div>
            <div className="relative flex flex-col gap-1">
              <span aria-hidden="true" className="absolute bottom-6 left-7 top-12 hidden w-0.5 rounded-sm bg-[var(--border)] lg:block" />
              <p className={navLabel}>Impact areas</p>
              <div className="grid grid-cols-2 gap-1 max-[23rem]:grid-cols-1 lg:grid-cols-1">
                {AREAS.map((item, index) => navItem(item.id, item.label, item.icon, index + 1))}
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <p className={navLabel}>Learning</p>
              {navItem("learning", "Learning and insights", Lightbulb)}
            </div>
          </nav>
          <div className="relative isolate hidden flex-col gap-3 overflow-hidden rounded-[var(--radius-card)] bg-[var(--brand-deep)] p-6 text-[var(--brand-foreground)] lg:flex">
            <span aria-hidden="true" className="absolute -right-14 -top-12 -z-10 size-[11.25rem] rounded-full border-[1.375rem] border-[var(--brand)]" />
            <Tile icon={BookOpen} tone="white" />
            <p className="mt-2 font-title text-xl font-bold">How we measure</p>
            <p className="text-sm text-[var(--on-brand-muted)]">Plain-language definitions for every indicator, and where each figure comes from.</p>
            <a
              href="#definitions"
              onClick={() => reveal("definitions")}
              className="mt-1.5 flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-tile)] bg-[var(--on-brand-tile)] font-bold text-[var(--on-brand-tile-ink)]"
            >
              Read definitions
              <ArrowRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </aside>

        {/* Report */}
        <div id="overview" data-report-section className="impact-report__body flex min-w-0 flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <nav aria-label="Breadcrumb" className="text-sm text-[var(--muted-foreground)]">
              <ol className="flex items-center gap-2">
                <li>
                  <Link href="/" className="font-semibold text-[var(--brand-text)] underline">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">Impact and Learning</li>
              </ol>
            </nav>
            <ReportSearch onGo={reveal} />
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex max-w-[40rem] flex-col gap-2">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-[2.5rem] font-bold leading-[1.1] tracking-[-0.02em]">Impact and Learning</h1>
                <Pill tone="warn" className="text-xs tracking-[0.04em]">SAMPLE DATA</Pill>
              </div>
              <p className="text-[var(--muted-foreground)]">
                How the network is growing, who it reaches and what is changing in workplaces, for members, partners and funders. Financial year 2025/26. Last updated 31 October 2026.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button type="button" variant="outline" size="default" aria-pressed={tables} onClick={() => setTables((value) => !value)} className="rounded-[var(--radius-tile)] text-base font-bold">
                {tables ? <ChartColumn aria-hidden="true" className="size-[1.125rem]" /> : <Table2 aria-hidden="true" className="size-[1.125rem]" />}
                {tables ? "Show charts" : "View charts as tables"}
              </Button>
              <Button type="button" variant="highlight" size="default" onClick={downloadAll} className="rounded-[var(--radius-tile)] text-base font-bold shadow-[var(--shadow-action)]">
                <Download aria-hidden="true" className="size-[1.125rem]" />
                Download data (CSV)
              </Button>
            </div>
          </div>

          <div role="status">
            {downloaded ? (
              <p className="flex items-center gap-3 rounded-[var(--radius-lg)] bg-[var(--status-good-bg)] px-4 py-3 font-bold text-[var(--status-good-fg)]">
                <CircleCheck aria-hidden="true" className="size-5 shrink-0" />
                Your download has started: {CSV_NAME}, with every figure on this page.
              </p>
            ) : null}
          </div>

          {/* Filters */}
          <form aria-label="Filters" onSubmit={(event) => event.preventDefault()} className="report-filters flex flex-col gap-3 rounded-[var(--radius-card)] bg-[var(--card)] p-4">
            <div className="flex flex-wrap items-end gap-3">
              <label className={LABEL}>
                Months on charts
                <span className="relative block">
                  <select value={period} onChange={(event) => setPeriod(event.target.value as typeof period)} className={SELECT}>
                    {PERIODS.map((option) => (
                      <option key={option.id} value={option.id}>{option.label}</option>
                    ))}
                  </select>
                  <CalendarDays aria-hidden="true" className="pointer-events-none absolute left-[0.9375rem] top-[0.8125rem] size-[1.125rem] text-[var(--brand-text)]" />
                </span>
              </label>
              <label className={LABEL}>
                Impact area
                <span className="relative block">
                  <select value={area} onChange={(event) => setArea(event.target.value as typeof area)} className={SELECT}>
                    <option value="all">All impact areas</option>
                    {AREAS.map((option) => (
                      <option key={option.id} value={option.id}>{option.label}</option>
                    ))}
                  </select>
                  <ClipboardList aria-hidden="true" className="pointer-events-none absolute left-[0.9375rem] top-[0.8125rem] size-[1.125rem] text-[var(--brand-text)]" />
                </span>
              </label>
              <label className={LABEL}>
                Sector
                <span className="relative block">
                  <select value={sector} onChange={(event) => setSector(event.target.value)} className={SELECT}>
                    <option value="all">All sectors</option>
                    {SECTORS.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                  <Briefcase aria-hidden="true" className="pointer-events-none absolute left-[0.9375rem] top-[0.8125rem] size-[1.125rem] text-[var(--brand-text)]" />
                </span>
              </label>
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setPeriod("all");
                  setArea("all");
                  setSector("all");
                }}
                className="rounded-[var(--radius-tile)] text-base font-bold text-[var(--highlight-text)]"
              >
                Reset filters
              </Button>
            </div>
            <p role="status" className="pl-1 text-sm text-[var(--muted-foreground)]">
              {filtered
                ? `Showing ${area === "all" ? "all impact areas" : `${AREAS.find((a) => a.id === area)?.label} only`}. Months apply to the two monthly charts; sector applies to the two sector charts. Other figures cover the full period.`
                : "Months apply to the two monthly charts; sector applies to the two sector charts. Other figures cover the full period."}
            </p>
          </form>

          {/* At a glance */}
          <section aria-labelledby="glance-heading" className="report-glance flex flex-col gap-4 rounded-[var(--radius-card)] bg-[var(--brand-deep)] p-6 text-[var(--brand-foreground)]">
            <div className="flex items-center gap-3">
              <Tile icon={Zap} tone="highlight" />
              <div>
                <h2 id="glance-heading" className="text-2xl font-bold">At a glance</h2>
                <p className="mt-1 text-sm text-[var(--on-brand-muted)]">Four things to know about this period.</p>
              </div>
            </div>
            <ul className="grid gap-3 [grid-template-columns:repeat(auto-fit,minmax(min(13.75rem,100%),1fr))]">
              {GLANCE.map((item) => (
                <li key={item.title} className="flex flex-col gap-3 rounded-[var(--radius-lg)] bg-[var(--brand)] p-4">
                  <div className="flex items-center gap-3">
                    <Tile icon={item.icon} tone="white" />
                    <Pill tone={item.tone} className="text-xs">{item.tag}</Pill>
                  </div>
                  <p className="font-extrabold">{item.title}</p>
                  <p className="text-sm text-[var(--on-brand-muted)]">{item.text}</p>
                  <a href={`#${item.target}`} onClick={() => reveal(item.target)} className="mt-auto inline-flex min-h-11 items-center gap-2 self-start text-sm font-bold underline underline-offset-4">
                    {item.link}
                    <ArrowRight aria-hidden="true" className="size-[0.9375rem]" />
                  </a>
                </li>
              ))}
            </ul>
          </section>

          {/* How to read */}
          {guide ? (
            <aside aria-label="How to read this page" className="report-guide flex flex-wrap items-center gap-x-6 gap-y-3 rounded-[var(--radius-lg)] border border-dashed border-[var(--border-strong)] bg-[var(--card)] py-3 pl-4 pr-3 text-sm">
              <p className="flex items-center gap-2 font-extrabold text-[var(--brand-text)]">
                <Info aria-hidden="true" className="size-[1.125rem]" />
                How to read this page
              </p>
              <span className="flex items-center gap-2"><Delta value={9.8} />Up on last period</span>
              <span className="flex items-center gap-2"><Delta value={-3.1} />Down on last period</span>
              <span className="flex items-center gap-2">
                <span className="w-11"><ProgressBar pct={75} /></span>
                Progress to target
              </span>
              <span className="flex items-center gap-2 font-semibold">
                <span aria-hidden="true" className="flex gap-2 font-extrabold">
                  <span className="text-[var(--status-good-fg)]">✓</span>
                  <span className="text-[var(--status-warn-fg)]">!</span>
                  <span className="text-[var(--status-bad-fg)]">✕</span>
                </span>
                On track, at risk, behind
              </span>
              <Button
                type="button"
                variant="secondary"
                onClick={() => {
                  flushSync(() => setGuide(false));
                  headline.current?.focus();
                }}
                className="ml-auto rounded-[var(--radius-tile)] font-bold"
              >
                Got it
              </Button>
            </aside>
          ) : null}

          {/* Headline indicators */}
          <section id="headline" aria-labelledby="headline-heading" className="report-headline flex flex-col gap-4">
            <h2 id="headline-heading" ref={headline} tabIndex={-1} className="text-2xl font-bold focus:outline-none">Headline indicators</h2>
            <ul className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(15.625rem,100%),1fr))]">
              <li className="relative isolate flex flex-col gap-4 overflow-hidden rounded-[var(--radius-card)] bg-[var(--brand)] p-6 text-[var(--brand-foreground)] shadow-[var(--shadow-lift)]">
                <span aria-hidden="true" className="absolute -bottom-28 -right-20 -z-10 size-[13.75rem] rounded-full border-[1.75rem] border-[var(--on-brand-ring)]" />
                <div className="flex items-start justify-between">
                  <Tile icon={Users} tone="white" size="lg" />
                  <Delta value={9.8} />
                </div>
                <p className="font-bold">Active members</p>
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="font-title text-4xl font-bold leading-none">428</span>
                  <span className="text-sm text-[var(--on-brand-muted)]">vs previous period</span>
                </div>
                <div className="flex flex-col gap-2">
                  <ProgressBar pct={95} token="--on-brand-tile" track="bg-[var(--on-brand-ring)]" />
                  <span className="text-sm">95% of target (450)</span>
                </div>
              </li>
              {KPIS.map((kpi) => (
                <Card as="li" key={kpi.id} className="flex flex-col gap-4">
                  <div className="flex items-start justify-between">
                    <Tile icon={KPI_ICONS[kpi.id]} size="lg" />
                    <Delta value={kpi.delta} />
                  </div>
                  <p className="font-bold">{kpi.label}</p>
                  <div className="flex flex-wrap items-baseline gap-3">
                    <span className="font-title text-4xl font-bold leading-none">{kpi.value}</span>
                    <span className="text-sm text-[var(--muted-foreground)]">vs previous period</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <ProgressBar pct={kpi.pct} token={kpi.delta < 0 ? "--highlight" : "--data-2"} />
                    <span className="text-sm text-[var(--muted-foreground)]">{kpi.target}</span>
                  </div>
                </Card>
              ))}
            </ul>
          </section>

          {/* 1 Membership */}
          {shows("membership") ? (
            <section id="membership" data-report-section aria-labelledby="membership-heading" className="report-area flex flex-col gap-6 pt-6">
              <AreaHeading id="membership-heading" number={1} icon={Users} title="Membership growth and engagement" lead="How is the network growing and how active are members?" />
              <div className="grid gap-6 xl:grid-cols-3">
                <Figure
                  className="xl:col-span-2"
                  icon={TrendingUp}
                  title="Members over time"
                  summary={`Membership grew ${growth}% from ${firstMonth.month} to ${lastMonth.month} 2026, from ${firstMonth.total} to ${lastMonth.total} members, led by financial services.`}
                  csvName="kbdn-members-over-time.csv"
                  table={{ headers: ["Month", "Total members", "New members"], rows: months.map((m) => [m.month, m.total, m.fresh]) }}
                  legend={
                    <ul className="flex flex-wrap items-center gap-4 text-sm font-semibold text-[var(--muted-foreground)]">
                      <li className="flex items-center gap-2"><span aria-hidden="true" className="chart-mark h-[3px] w-3.5 rounded-sm bg-[var(--data-2)]" />Total members (left axis)</li>
                      <li className="flex items-center gap-2"><Swatch token="--data-4" />New members (right axis)</li>
                    </ul>
                  }
                >
                  <MembersChart data={months} />
                </Figure>

                <Figure
                  icon={Briefcase}
                  title="Members by sector"
                  summary={pickedMembers ? `${pickedMembers.label} has ${pickedMembers.value} of the 428 active members.` : "Financial services is the largest group, with 92 of the 428 active members."}
                  csvName="kbdn-members-by-sector.csv"
                  table={{ headers: ["Sector", "Members"], rows: sectorRows.map((row) => [row.label, row.value]) }}
                >
                  <ul className="flex flex-col gap-4">
                    {sectorRows.map((row) => (
                      <li key={row.label} className="flex flex-col gap-2">
                        <div className="flex justify-between gap-3 text-sm font-bold">
                          <span>{row.label}</span>
                          <span>{row.value}</span>
                        </div>
                        <ProgressBar pct={(row.value / 92) * 100} token={row.token} height="h-2.5" />
                      </li>
                    ))}
                  </ul>
                </Figure>
              </div>
              <ul className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(12.5rem,100%),1fr))]">
                {ENGAGEMENT.map((item, index) => (
                  <FactCard key={item.label} icon={ENGAGEMENT_ICONS[index]} {...item} />
                ))}
              </ul>
            </section>
          ) : null}

          {/* 2 Training */}
          {shows("training") ? (
            <section id="training" data-report-section aria-labelledby="training-heading" className="report-area flex flex-col gap-6 pt-6">
              <AreaHeading id="training-heading" number={2} icon={GraduationCap} title="Training and participation" lead="Who is being reached, and through which activities?" />
              <div className="grid gap-6 lg:grid-cols-2">
                <Figure
                  icon={CalendarDays}
                  title="Participants by quarter"
                  summary="1,955 people took part across 38 sessions in FY 2025/26. Q4 was the busiest quarter, with 640 people across 13 sessions."
                  csvName="kbdn-participants-by-quarter.csv"
                  table={{ headers: ["Quarter", "Participants", "Sessions"], rows: QUARTERS.map((q) => [q.quarter, q.people, q.sessions]) }}
                >
                  <QuarterChart data={QUARTERS} />
                </Figure>

                <Figure
                  icon={Accessibility}
                  title="Participants by profile"
                  summary="54% of participants were women, 38% were persons with disabilities and 61% were member staff."
                  csvName="kbdn-participants-by-profile.csv"
                  table={{
                    headers: ["Group", "Share of participants (%)"],
                    rows: PROFILES.flatMap((profile) => profile.parts.map(([label, pct]) => [`${profile.title}: ${label}`, pct])),
                  }}
                >
                  <div className="flex flex-col gap-5">
                    {PROFILES.map((profile) => (
                      <div key={profile.title} className="flex flex-col gap-3">
                        <p className="text-sm font-extrabold">{profile.title}</p>
                        <div aria-hidden="true" className="flex h-3.5 gap-1">
                          {profile.parts.map(([label, pct], index) => (
                            <div key={label} className="chart-mark rounded-full" style={{ width: `${pct}%`, backgroundColor: `var(${["--data-1", "--data-4", "--data-6"][index]})` }} />
                          ))}
                        </div>
                        <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-[var(--muted-foreground)]">
                          {profile.parts.map(([label, pct], index) => (
                            <li key={label} className="flex items-center gap-2">
                              <Swatch token={["--data-1", "--data-4", "--data-6"][index]} />
                              {label} <strong className="text-[var(--foreground)]">{pct}%</strong>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </Figure>
              </div>

              <Card className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <CardHeading icon={CalendarDays}>Recent trainings and events</CardHeading>
                  <Link href="/events" className="inline-flex min-h-11 items-center text-sm font-bold text-[var(--brand-text)] underline underline-offset-4">See all events</Link>
                </div>
                <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Recent trainings and events, table">
                  <table className="w-full min-w-[40rem] border-collapse">
                    <thead>
                      <tr className="text-left text-xs uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                        <th scope="col" className="p-3 font-extrabold">Title</th>
                        <th scope="col" className="p-3 font-extrabold">Date</th>
                        <th scope="col" className="p-3 font-extrabold">Format</th>
                        <th scope="col" className="p-3 text-right font-extrabold">Participants</th>
                        <th scope="col" className="p-3 text-right font-extrabold">Satisfaction</th>
                      </tr>
                    </thead>
                    <tbody>
                      {TRAININGS.map((training) => (
                        <tr key={training.title} className="border-t border-[var(--border)]">
                          <th scope="row" className="px-3 py-4 text-left font-bold">{training.title}</th>
                          <td className="px-3 py-4 text-[var(--muted-foreground)]">{training.date}</td>
                          <td className="px-3 py-4">
                            <Pill tone={training.format === "Online" ? "bad" : "soft"} className="font-bold">
                              {training.format === "Online" ? <Video aria-hidden="true" className="size-3.5" /> : <MapPin aria-hidden="true" className="size-3.5" />}
                              {training.format}
                            </Pill>
                          </td>
                          <td className="px-3 py-4 text-right font-bold">{training.people}</td>
                          <td className="px-3 py-4 text-right font-bold text-[var(--brand-text)]">
                            {training.score} <span className="font-semibold text-[var(--muted-foreground)]">/ 5</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </section>
          ) : null}

          {/* 3 Inclusion */}
          {shows("inclusion") ? (
            <section id="inclusion" data-report-section aria-labelledby="inclusion-heading" className="report-area flex flex-col gap-6 pt-6">
              <AreaHeading id="inclusion-heading" number={3} icon={Accessibility} title="Disability inclusion achievements" lead="What has changed in workplaces because of the network?" />
              <ul className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(12.5rem,100%),1fr))]">
                {INCLUSION.map((item, index) => (
                  <FactCard key={item.label} icon={INCLUSION_ICONS[index]} {...item} />
                ))}
              </ul>
              <div className="grid gap-6 lg:grid-cols-2">
                <Figure
                  icon={Handshake}
                  title="Inclusion commitments by sector"
                  summary={pickedCommitment ? `${pickedCommitment.label} accounts for ${pickedCommitment.value} of the 68 employer commitments.` : "Financial services made the most of the 68 employer commitments, with 18, followed by manufacturing with 14."}
                  csvName="kbdn-commitments-by-sector.csv"
                  table={{ headers: ["Sector", "Commitments"], rows: COMMITMENTS.map((row) => [row.label, row.value]) }}
                >
                  <div className="flex flex-wrap items-center gap-6">
                    <Donut size={200} thickness={22} segments={COMMITMENTS} centre={String(pickedCommitment?.value ?? 68)} caption="commitments" selected={pickedCommitment?.label} />
                    <ul className="flex flex-[1_1_12.5rem] flex-col gap-3">
                      {COMMITMENTS.map((row) => (
                        <li key={row.label} className={`flex items-center gap-3 ${pickedCommitment && pickedCommitment !== row ? "text-[var(--muted-foreground)]" : ""}`}>
                          <Swatch token={row.token} round={false} />
                          <span className="flex-1 font-semibold">{row.label}</span>
                          <span className="font-extrabold">{row.value}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Figure>

                <article aria-labelledby="story-heading" className="report-story flex min-w-0 flex-col overflow-hidden rounded-[var(--radius-card)] bg-[var(--brand-deep)] text-[var(--brand-foreground)]">
                  <figure className="relative">
                    <Image
                      src="/photos/impact-story.jpg"
                      width={1280}
                      height={579}
                      sizes="(min-width: 1024px) 40vw, 100vw"
                      alt="A smiling woman in a mustard cardigan sits in a wheelchair outdoors. Behind her stand a man in sunglasses holding a white cane and a man in a grey hoodie. To the right, a woman wearing a hearing aid signs with her hands, near a blue wheelchair-access sign."
                      className="block h-60 w-full object-cover object-[40%_30%]"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-[var(--highlight)] px-3 py-1 text-xs font-extrabold tracking-[0.06em] text-[var(--highlight-ink)]">SAMPLE STORY</span>
                    <figcaption className="bg-[var(--brand)] px-6 py-3 text-sm text-[var(--on-brand-muted)]">One team at work, with access built into the place they meet.</figcaption>
                  </figure>
                  <div className="flex flex-1 flex-col gap-3 p-6">
                    <h3 id="story-heading" className="text-xl font-bold leading-[1.3]">When the workplace is accessible, talent shows up</h3>
                    <p className="text-[var(--on-brand-muted)]">Ramps, sign language support, screen-reader-friendly tools and flexible interviews are small changes with a big effect. KBDN member employers are making them, so persons with disabilities can join, stay and grow in Kenyan workplaces.</p>
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[var(--brand)] pt-4">
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--on-brand-muted)]">
                        <Accessibility aria-hidden="true" className="size-4" />
                        Disability inclusion
                      </span>
                      <Link href="/news" className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-tile)] bg-[var(--on-brand-tile)] px-5 font-bold text-[var(--on-brand-tile-ink)]">
                        Read more stories in News
                        <ArrowRight aria-hidden="true" className="size-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              </div>
            </section>
          ) : null}

          {/* 4 Workplan */}
          {shows("workplan") ? (
            <section id="workplan" data-report-section aria-labelledby="workplan-heading" className="report-area flex flex-col gap-6 pt-6">
              <AreaHeading id="workplan-heading" number={4} icon={ClipboardList} title="Progress against workplan indicators" lead="Are we on track against what we planned?" />
              <Card as="div" className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 rounded-[var(--radius-lg)] bg-[var(--background)] p-4">
                  <div className="flex flex-[1_1_16.25rem] flex-col gap-2">
                    <div className="flex justify-between gap-3 text-sm font-bold">
                      <span>Average progress across all indicators</span>
                      <span className="font-extrabold text-[var(--brand-text)]">82%</span>
                    </div>
                    <ProgressBar pct={82} height="h-2.5" track="bg-[var(--report-track)]" />
                  </div>
                  <p className="text-sm text-[var(--muted-foreground)]"><strong className="text-[var(--foreground)]">3 of 6</strong> indicators still to reach 90% of target</p>
                </div>
                <div role="group" aria-label="Filter indicators by status" className="flex flex-wrap gap-2">
                  {(["all", "On track", "At risk", "Behind"] as const).map((key) => {
                    const on = status === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setStatus(key)}
                        className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-bold ${
                          on ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]" : "border-[var(--border-strong)] bg-[var(--card)] text-[var(--brand-text)]"
                        }`}
                      >
                        {key === "all" ? "All indicators" : key}
                        <span className="grid h-[1.375rem] min-w-[1.375rem] place-items-center rounded-full bg-[var(--report-tile)] px-1.5 text-xs font-extrabold text-[var(--brand-text)]">
                          {key === "all" ? WORKPLAN.length : WORKPLAN.filter((row) => row.status === key).length}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p role="status" className="text-sm font-semibold text-[var(--muted-foreground)]">
                  Showing {shownWorkplan.length} of {WORKPLAN.length} indicators{status === "all" ? "" : `: ${status}`}
                </p>
                <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Workplan indicators, table">
                  <table className="w-full min-w-[47.5rem] border-collapse">
                    <thead>
                      <tr className="text-left text-xs uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                        <th scope="col" className="p-3 font-extrabold">Indicator</th>
                        <th scope="col" className="p-3 text-right font-extrabold">Baseline</th>
                        <th scope="col" className="p-3 text-right font-extrabold">Target</th>
                        <th scope="col" className="p-3 text-right font-extrabold">Actual</th>
                        <th scope="col" className="w-[28%] p-3 font-extrabold">Progress</th>
                        <th scope="col" className="p-3 font-extrabold">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {shownWorkplan.map((row) => (
                        <tr key={row.name} className="border-t border-[var(--border)]">
                          <th scope="row" className="px-3 py-4 text-left font-bold">{row.name}</th>
                          <td className="px-3 py-4 text-right text-[var(--muted-foreground)]">{row.base}</td>
                          <td className="px-3 py-4 text-right text-[var(--muted-foreground)]">{row.target}</td>
                          <td className="px-3 py-4 text-right font-extrabold">{row.actual}</td>
                          <td className="px-3 py-4">
                            <div className="flex items-center gap-3">
                              <div className="flex-1"><ProgressBar pct={row.pct} token={STATUS[row.status].bar} height="h-2" /></div>
                              <span className="min-w-10 text-right text-sm font-extrabold">{row.pct}%</span>
                            </div>
                          </td>
                          <td className="px-3 py-4">
                            <Pill tone={STATUS[row.status].tone}>
                              <span aria-hidden="true">{STATUS[row.status].symbol}</span>
                              {row.status}
                            </Pill>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-sm text-[var(--muted-foreground)]">Status key: ✓ On track (90% or more of the period target), ! At risk (60 to 89%), ✕ Behind (under 60%). Sample thresholds, still to be agreed.</p>
              </Card>
            </section>
          ) : null}

          {/* 5 Advocacy */}
          {shows("advocacy") ? (
            <section id="advocacy" data-report-section aria-labelledby="advocacy-heading" className="report-area flex flex-col gap-6 pt-6">
              <AreaHeading id="advocacy-heading" number={5} icon={Megaphone} title="Advocacy, partnerships and knowledge products" lead="How is KBDN influencing policy and sharing what it learns?" />
              <div className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(17.5rem,100%),1fr))]">
                <Card className="flex flex-col gap-4">
                  <div>
                    <CardHeading icon={Megaphone}>Advocacy highlights</CardHeading>
                    <p className="mt-2 text-sm text-[var(--muted-foreground)]"><strong className="text-[var(--foreground)]">9</strong> engagements in the period.</p>
                  </div>
                  <ol className="flex flex-col gap-4">
                    {ADVOCACY.map((item, index) => (
                      <li key={item.title} className="flex gap-3">
                        <Tile icon={ADVOCACY_ICONS[index]} />
                        <div>
                          <p className="font-bold">{item.title}</p>
                          <p className="mt-0.5 text-sm text-[var(--muted-foreground)]">{item.meta}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </Card>

                <Figure
                  icon={Handshake}
                  title="Partnerships"
                  summary="81 active partners. More than half, 42, are in the private sector."
                  csvName="kbdn-partnerships.csv"
                  table={{ headers: ["Partner type", "Partners"], rows: PARTNERS.map((row) => [row.label, row.value]) }}
                >
                  <ul className="flex flex-col gap-3">
                    {PARTNERS.map((row) => (
                      <li key={row.label} className="flex flex-col gap-2">
                        <div className="flex justify-between gap-2 text-sm font-bold">
                          <span>{row.label}</span>
                          <span>{row.value}</span>
                        </div>
                        <ProgressBar pct={(row.value / 42) * 100} token={row.token} />
                      </li>
                    ))}
                  </ul>
                </Figure>

                <Card className="flex flex-col gap-4">
                  <div>
                    <CardHeading icon={FileCheck}>Knowledge products</CardHeading>
                    <p className="mt-2 text-sm text-[var(--muted-foreground)]">
                      <strong className="text-[var(--foreground)]">9</strong> published, <strong className="text-[var(--foreground)]">4,820</strong> downloads.
                    </p>
                  </div>
                  <ul className="flex flex-col gap-3">
                    {KNOWLEDGE.map((item) => (
                      <li key={item.title}>
                        <Link href="/resources" className="flex items-center gap-3 rounded-[var(--radius-lg)] bg-[var(--report-field)] p-3 hover:bg-[var(--report-tile)]">
                          <Tile icon={FileText} />
                          <span className="min-w-0 flex-1">
                            <span className="block font-bold">{item.title}<span className="sr-only"> in Resources</span></span>
                            <span className="block text-sm text-[var(--muted-foreground)]">{item.downloads} downloads</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            </section>
          ) : null}

          {/* 6 Website */}
          {shows("website") ? (
            <section id="website" data-report-section aria-labelledby="website-heading" className="report-area flex flex-col gap-6 pt-6">
              <AreaHeading id="website-heading" number={6} icon={Globe} title="Website analytics and engagement" lead="Who is reading and using what we publish?" />
              <ul className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(13rem,100%),1fr))]">
                {WEB.map((item, index) => (
                  <FactCard key={item.label} icon={WEB_ICONS[index]} label={item.label} value={item.value} note="vs previous period" aside={<Delta value={item.delta} />} />
                ))}
              </ul>
              <div className="grid gap-6 xl:grid-cols-3">
                <Figure
                  className="xl:col-span-2"
                  icon={Activity}
                  title="Visits over time"
                  summary={`${topVisits.month} was the strongest month shown, with ${topVisits.visits.toLocaleString("en-KE")} visits and ${topVisits.unique.toLocaleString("en-KE")} unique visitors.`}
                  csvName="kbdn-visits-over-time.csv"
                  table={{ headers: ["Month", "Visits", "Unique visitors"], rows: months.map((m) => [m.month, m.visits, m.unique]) }}
                  legend={
                    <ul className="flex flex-wrap items-center gap-4 text-sm font-semibold text-[var(--muted-foreground)]">
                      <li className="flex items-center gap-2"><Swatch token="--data-4" />Visits</li>
                      <li className="flex items-center gap-2"><Swatch token="--data-2" />Unique visitors</li>
                    </ul>
                  }
                >
                  <VisitsChart data={months} />
                </Figure>
                <Card className="flex flex-col gap-4">
                  <CardHeading icon={TrendingUp}>Top pages and downloads</CardHeading>
                  <ol className="flex flex-col">
                    {TOP_PAGES.map((page, index) => (
                      <li key={page.title} className="flex items-center gap-3 border-t border-[var(--border)] py-3">
                        <span className="grid size-7 shrink-0 place-items-center rounded-[var(--radius-sm)] bg-[var(--report-tile)] text-sm font-extrabold text-[var(--brand-text)]">{index + 1}</span>
                        <span className="min-w-0 flex-1 font-bold">{page.title}</span>
                        <span className="whitespace-nowrap text-sm text-[var(--muted-foreground)]">{page.views}</span>
                      </li>
                    ))}
                  </ol>
                </Card>
              </div>
              <div className="grid gap-6 lg:grid-cols-2">
                <Figure
                  icon={Share2}
                  title="Traffic sources"
                  summary="Search brings the most visitors, at 46%, followed by direct visits at 28%."
                  csvName="kbdn-traffic-sources.csv"
                  table={{ headers: ["Source", "Share of visits (%)"], rows: TRAFFIC.map((row) => [row.label, row.value]) }}
                >
                  <ul className="flex flex-col gap-4">
                    {TRAFFIC.map((row, index) => (
                      <li key={row.label} className="flex flex-wrap items-center gap-x-4 gap-y-2">
                        <span className="flex w-40 shrink-0 items-center gap-3 text-sm font-bold">
                          <Tile icon={TRAFFIC_ICONS[index]} />
                          {row.label}
                        </span>
                        <div className="min-w-24 flex-1"><ProgressBar pct={row.value} token="--data-3" height="h-3" /></div>
                        <span className="w-10 shrink-0 text-right text-sm font-extrabold">{row.value}%</span>
                      </li>
                    ))}
                  </ul>
                </Figure>
                <Figure
                  icon={Monitor}
                  title="Devices"
                  summary="Most visitors use a phone: 64% on mobile, 31% on desktop and 5% on tablet."
                  csvName="kbdn-devices.csv"
                  table={{ headers: ["Device", "Share of visits (%)"], rows: DEVICES.map((row) => [row.label, row.value]) }}
                >
                  <div className="flex flex-wrap items-center gap-6">
                    <Donut size={150} thickness={20} segments={DEVICES} centre="64%" />
                    <ul className="flex flex-[1_1_10rem] flex-col gap-3">
                      {DEVICES.map((row) => (
                        <li key={row.label} className="flex items-center gap-3">
                          <Swatch token={row.token} round={false} />
                          <span className="flex-1 font-semibold">{row.label}</span>
                          <strong>{row.value}%</strong>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="mt-4 rounded-[var(--radius-tile)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--muted-foreground)]">Use of assistive features is not measured here. It would be reported only if measured with consent.</p>
                </Figure>
              </div>
            </section>
          ) : null}

          {/* Learning */}
          <section id="learning" data-report-section aria-labelledby="learning-heading" className="report-learning flex flex-col gap-6 pt-6">
            <div className="flex items-center gap-4">
              <span aria-hidden="true" className="grid size-[3.25rem] shrink-0 place-items-center rounded-[var(--radius-lg)] bg-[var(--brand-deep)] text-[var(--brand-foreground)]">
                <Lightbulb className="size-6" strokeWidth={2} />
              </span>
              <div>
                <h2 id="learning-heading" className="text-2xl font-bold">Learning and insights</h2>
                <p className="mt-1 text-[var(--muted-foreground)]">What we are learning, and what we will do differently.</p>
              </div>
            </div>
            <div className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(16.25rem,100%),1fr))]">
              {LEARNING.map((item) => {
                const onBrand = item.tone === "next";
                const Icon = LEARNING_ICONS[item.tone];
                return (
                  <article key={item.title} className={`flex flex-col gap-3 rounded-[var(--radius-card)] p-6 ${onBrand ? "bg-[var(--brand-deep)] text-[var(--brand-foreground)]" : "bg-[var(--card)]"}`}>
                    <Pill tone={item.tone} className="self-start text-xs uppercase tracking-[0.06em]">
                      <Icon aria-hidden="true" className="size-[0.9375rem]" />
                      {item.tag}
                    </Pill>
                    <h3 className="text-xl font-bold leading-[1.3]">{item.title}</h3>
                    <p className={onBrand ? "text-[var(--on-brand-muted)]" : "text-[var(--muted-foreground)]"}>{item.text}</p>
                    <Link href="/resources" className={`mt-auto inline-flex min-h-11 items-center font-bold underline underline-offset-4 ${onBrand ? "" : "text-[var(--brand-text)]"}`}>
                      Find learning briefs in Resources
                      <span className="sr-only"> about {item.title.toLowerCase()}</span>
                    </Link>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Definitions */}
          <section id="definitions" data-report-section aria-labelledby="definitions-heading" className="report-definitions pt-6">
            <Card as="div" className="grid gap-8 lg:grid-cols-2">
              <div>
                <h2 id="definitions-heading" className="flex items-center gap-3 text-2xl font-bold">
                  <Tile icon={BookOpenText} />
                  How we measure
                </h2>
                <dl className="mt-4 flex flex-col gap-3">
                  {DEFINITIONS.map((item) => (
                    <div key={item.term}>
                      <dt className="font-bold">{item.term}</dt>
                      <dd className="text-sm text-[var(--muted-foreground)]">{item.text}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div>
                <h3 className="flex items-center gap-3 text-xl font-bold">
                  <Tile icon={CircleDot} />
                  How this report is kept up to date
                </h3>
                <div className="mt-4 flex flex-col gap-3 text-[var(--muted-foreground)]">
                  <p>An administrator enters each quarter&apos;s figures through a form in the content management system, or uploads a spreadsheet and corrects anything the import flags. Figures save as a draft and go live only after a second person reviews them.</p>
                  <p>No developer is involved in a reporting round, and no figure appears here that a named person has not signed off.</p>
                </div>
              </div>
            </Card>
          </section>

          {/* Close */}
          <section aria-labelledby="close-heading" className="report-close relative isolate mt-2 flex flex-wrap items-center justify-between gap-4 overflow-hidden rounded-[var(--radius-card)] bg-[var(--brand-deep)] p-6 text-[var(--brand-foreground)] sm:p-8">
            <span aria-hidden="true" className="absolute -right-24 -top-32 -z-10 size-[16.25rem] rounded-full border-[1.875rem] border-[var(--brand)]" />
            <div className="flex max-w-[38.75rem] items-center gap-4">
              <span aria-hidden="true" className="grid size-[3.25rem] shrink-0 place-items-center rounded-[var(--radius-lg)] bg-[var(--on-brand-tile)] text-[var(--status-good-fg)]">
                <CircleCheck className="size-6" />
              </span>
              <div>
                <h2 id="close-heading" className="text-2xl font-bold">Thank you for supporting inclusive workplaces</h2>
                <p className="mt-2 text-[var(--on-brand-muted)]">These are sample figures. In the live report, every figure comes from KBDN members. Take the data with you, or talk to us about what it means.</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button type="button" variant="highlight" size="lg" onClick={downloadAll} className="rounded-[var(--radius-tile)] text-base font-bold shadow-[var(--shadow-action)]">
                <Download aria-hidden="true" className="size-[1.125rem]" />
                Download data (CSV)
              </Button>
              <Button asChild variant="onBrand" size="lg" className="rounded-[var(--radius-tile)] text-base font-bold">
                <Link href="/contact">Contact the secretariat</Link>
              </Button>
            </div>
            <div className="flex-[1_1_100%] border-t border-[var(--brand)] pt-5">
              <ReportUpdates />
            </div>
          </section>

          <p className="px-1 pt-1 text-sm text-[var(--muted-foreground)]">
            Sample data, last updated 31 October 2026.{" "}
            <a href="#definitions" onClick={() => reveal("definitions")} className="text-[var(--brand-text)] underline">Indicator definitions</a>
            {" · "}
            <Link href="/accessibility" className="text-[var(--brand-text)] underline">Accessibility statement</Link>
          </p>
        </div>
      </div>
    </TablesContext.Provider>
  );
}
