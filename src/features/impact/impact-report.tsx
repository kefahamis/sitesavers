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
  Building2,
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
  Hand,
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
  Share2,
  Table2,
  Tags,
  TrendingUp,
  User,
  UserPlus,
  Users,
  Smile,
  Video,
  Volume2,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

import { downloadCsv } from "@/components/charts/csv";
import { SignLanguageSummary } from "@/components/site/sign-language-summary";
import { setPrefs } from "@/lib/a11y-prefs";
import { speakFrom } from "@/lib/speech";
import { Button } from "@/components/ui/button";
import {
  ACTIVE_DESCRIPTION,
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
  MEMBERS_BY_REGION,
  MEMBERS_BY_TYPE,
  PERIODS,
  SECTORS,
  TOP_PAGES,
  TRAFFIC,
  TRAININGS,
  WEB,
  WORKPLAN,
  fullReportRows,
  reportView,
  type ReportFilters,
  type StatusKey,
} from "@/data/impact-report";
import { BarChart, Donut, MonthChart, QuarterChart, VisitsChart } from "./report-charts";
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

/** Each way into the report, with who it is most useful for. */
const WAYS: { id: string; icon: LucideIcon; label: string; helps: string; href?: string }[] = [
  { id: "listen", icon: Volume2, label: "Listen to the report", helps: "Read aloud by your device. Useful if reading is tiring or hard." },
  { id: "plain", icon: Smile, label: "Read it in plain words", helps: "A short Easy Read summary with pictures.", href: "#plain-words" },
  { id: "ksl", icon: Hand, label: "Watch it in Kenyan Sign Language", helps: "The same summary, signed, with captions.", href: "#plain-words" },
  { id: "tables", icon: Table2, label: "View charts as tables", helps: "For screen readers, and anyone who prefers numbers." },
  { id: "formats", icon: FileText, label: "Ask for Braille, audio or large print", helps: "We send it within two working days.", href: "/contact?topic=format&about=Impact%20report%202025%2F26#enquiry" },
  { id: "words", icon: BookOpenText, label: "What the words mean", helps: "How each figure is measured.", href: "#definitions" },
];

/** The Easy Read summary: short sentences, one idea each, the same sample facts as "At a glance". */
const PLAIN_WORDS: { icon: LucideIcon; text: string }[] = [
  { icon: Users, text: "428 employers are members now. That is more than last year." },
  { icon: GraduationCap, text: "1,955 people came to our training this year." },
  { icon: CircleAlert, text: "We planned 250 job placements. So far there are 146. We need to do more." },
  { icon: Globe, text: "Our website had 31,300 visits. Most people used a phone." },
];

const KPI_ICONS: Record<string, LucideIcon> = { new: UserPlus, events: CalendarCheck, people: Users, commitments: Handshake, visits: Globe };
const ENGAGEMENT_ICONS = [CalendarCheck, Activity, Download, Mail];
const INCLUSION_ICONS = [FileCheck, Briefcase, TrendingUp, Wrench];
const WEB_ICONS = [Eye, User, Clock, Download];
const ADVOCACY_ICONS = [Briefcase, Landmark, FileCheck];
const LEARNING_ICONS = { good: CircleCheck, bad: CircleAlert, next: ArrowRight };

const SELECT =
  "min-h-11 w-full appearance-none rounded-[var(--radius-tile)] border border-[var(--input)] bg-[var(--report-field)] pl-11 pr-4 text-base font-semibold normal-case tracking-normal text-[var(--foreground)]";
const GROUP_LABEL = "mt-2 text-xs font-extrabold uppercase tracking-[0.12em] text-[var(--muted-foreground)]";
const LABEL = "flex flex-[1_1_11.25rem] flex-col gap-2 pl-1 text-xs font-extrabold uppercase tracking-[0.06em] text-[var(--muted-foreground)]";

export function ImpactReport() {
  const [tables, setTables] = useState(false);
  const [guide, setGuide] = useState(true);
  const [downloaded, setDownloaded] = useState(false);
  const [status, setStatus] = useState<"all" | StatusKey>("all");
  const [period, setPeriod] = useState<ReportFilters["period"]>("all");
  const [area, setArea] = useState<"all" | AreaId>("all");
  const [sector, setSector] = useState("all");
  const [region, setRegion] = useState("all");
  const [memberType, setMemberType] = useState("all");
  const [active, setActive] = useState("overview");
  const headline = useRef<HTMLHeadingElement>(null);
  const sidebar = useRef<HTMLElement>(null);

  // On a short screen the sticky sidebar scrolls itself: keep the current link
  // in view, moving only the sidebar and never the page.
  useEffect(() => {
    const box = sidebar.current;
    const link = box?.querySelector<HTMLElement>('[aria-current="location"]');
    const strip = link?.closest("nav");
    if (!box || !link || !strip) return;
    // Below the desktop layout the links are one sideways strip.
    if (strip.scrollWidth > strip.clientWidth) {
      strip.scrollLeft += link.getBoundingClientRect().left - strip.getBoundingClientRect().left - (strip.clientWidth - link.offsetWidth) / 2;
      return;
    }
    if (box.scrollHeight <= box.clientHeight) return;
    const [outer, inner] = [box.getBoundingClientRect(), link.getBoundingClientRect()];
    if (inner.top < outer.top) box.scrollTop -= outer.top - inner.top;
    else if (inner.bottom > outer.bottom) box.scrollTop += inner.bottom - outer.bottom;
  }, [active]);

  // Keep the sidebar in step with what is being read: the current section is
  // the last one whose top has passed a line 30% down the screen.
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("[data-report-section]");
    const update = () => {
      let current = "overview";
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= window.innerHeight * 0.3) current = section.id;
      });
      setActive(current);
    };
    const frame = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [area]);

  /**
   * An in-page link must land even when the area filter has hidden its target.
   * Committing the DOM here means the browser's own jump, which runs after this
   * handler, finds the section.
   */
  function reveal(target: string) {
    flushSync(() => {
      if (area !== "all" && area !== target) setArea("all");
    });
  }

  const shows = (id: AreaId) => area === "all" || area === id;
  const view = useMemo(() => reportView({ period, sector, region, memberType }), [period, sector, region, memberType]);
  const periodLabel = (PERIODS.find((p) => p.id === period) ?? PERIODS[0]).label;
  const { months } = view;
  const firstMonth = months[0];
  const lastMonth = months[months.length - 1];
  const growth = view.first ? Math.round(((view.active - view.first) / view.first) * 100) : 0;
  const topVisits = months.reduce((best, m) => (m.visits > best.visits ? m : best), months[0]);
  const topFresh = months.reduce((best, m) => (m.fresh > best.fresh ? m : best), months[0]);
  const topEvents = months.reduce((best, m) => (m.events > best.events ? m : best), months[0]);
  const topPeople = months.reduce((best, m) => (m.people > best.people ? m : best), months[0]);
  const count = (value: number) => value.toLocaleString("en-KE");
  const top = <Row extends { label: string; value: number }>(rows: Row[]) => rows.reduce((best, row) => (row.value > best.value ? row : best), rows[0]);
  const topSector = top(view.membersBySector);
  const topPeopleSector = top(view.peopleBySector);
  const topRegion = top(view.membersByRegion);
  const topType = top(view.membersByType);
  const topCategory = top(view.commitmentsByCategory);
  const topPartner = top(view.partners);
  const topCommitment = top(view.commitmentsBySector);
  const topQuarter = view.quarters.reduce((best, q) => (q.people > best.people ? q : best), view.quarters[0]);
  const narrowed = period !== "all" || sector !== "all" || region !== "all" || memberType !== "all";
  const categorised = sector !== "all" || region !== "all" || memberType !== "all";
  const KPI_VALUES: Record<string, number> = { new: view.fresh, events: view.events, people: view.people, commitments: view.commitments, visits: view.visits };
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
        className={`relative flex min-h-11 items-center gap-3 rounded-[var(--radius-tile)] px-3 py-2 font-bold transition-colors max-lg:shrink-0 max-lg:whitespace-nowrap duration-[var(--duration-fast)] ${
          current ? "bg-[var(--brand)] text-[var(--brand-foreground)]" : "hover:bg-[var(--report-tile)]"
        }`}
      >
        <span className="contents max-lg:hidden"><Tile icon={Icon} tone={current ? "white" : "soft"} /></span>
        <span className="min-w-0 flex-1">{label}</span>
        {number ? (
          <span aria-hidden="true" className={`hidden text-xs font-extrabold lg:inline ${current ? "" : "text-[var(--muted-foreground)]"}`}>
            0{number}
          </span>
        ) : null}
      </a>
    );
  };

  const navLabel = "mb-2 ml-3.5 hidden text-xs lg:block font-extrabold uppercase tracking-[0.12em] text-[var(--muted-foreground)]";

  return (
    <TablesContext.Provider value={tables}>
      <div className="impact-report mx-auto grid max-w-report gap-6 px-4 pb-16 pt-6 max-lg:[&_[id]]:scroll-mt-16 sm:px-6 lg:grid-cols-[16.5rem_minmax(0,1fr)] lg:items-start">
        {/* Sidebar */}
        <aside
          ref={sidebar}
          className="impact-report__sidebar z-30 flex min-w-0 flex-col gap-6 rounded-[var(--radius-card)] bg-[var(--card)] p-4 max-lg:sticky max-lg:top-[5.5625rem] max-lg:-mx-4 sm:max-lg:top-[5.8125rem] max-lg:rounded-none max-lg:border-b max-lg:border-[var(--border)] max-lg:p-1.5 max-sm:-mx-4 sm:max-lg:-mx-6 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto lg:pt-6"
        >
          <nav aria-label="On this page" className="flex flex-col gap-5 max-lg:flex-row max-lg:gap-1 max-lg:overflow-x-auto max-lg:[scrollbar-width:none]">
            <div className="flex flex-col gap-1 max-lg:contents">
              <p className={navLabel}>Report</p>
              {navItem("overview", "Overview", LayoutDashboard)}
              {navItem("dashboard", "Dashboard", ChartColumn)}
            </div>
            <div className="relative flex flex-col gap-1 max-lg:contents">
              <span aria-hidden="true" className="absolute bottom-6 left-7 top-12 hidden w-0.5 rounded-sm bg-[var(--border)] lg:block" />
              <p className={navLabel}>Impact areas</p>
              <div className="grid gap-1 max-lg:contents">
                {AREAS.map((item, index) => navItem(item.id, item.label, item.icon, index + 1))}
              </div>
            </div>
            <div className="flex flex-col gap-1 max-lg:contents">
              <p className={navLabel}>Learning</p>
              {navItem("learning", "Learning and insights", Lightbulb)}
            </div>
            <div className="contents lg:hidden">{navItem("definitions", "How we measure", BookOpen)}</div>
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
        <div id="overview" className="impact-report__body flex min-w-0 flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <nav aria-label="Breadcrumb" className="text-sm text-[var(--muted-foreground)]">
              <ol className="flex items-center gap-2">
                <li>
                  <Link href="/" className="inline-flex min-h-6 items-center font-semibold text-[var(--brand-text)] underline">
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
                How the network is growing, who it reaches and what is changing in workplaces, for members, partners and funders. Financial year 2025/26, July 2025 to June 2026. Last updated 31 October 2026.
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

          {/* Every way into this report, side by side, so each reader can pick
              theirs before meeting a single chart. */}
          <section aria-labelledby="ways-heading" className="report-ways flex flex-col gap-3 rounded-[var(--radius-card)] bg-[var(--card)] p-4 sm:p-5">
            <div>
              <h2 id="ways-heading" className="text-lg font-bold">Ways to read this report</h2>
              <p className="text-sm text-[var(--muted-foreground)]">Choose what works for you. Every chart on this page also has a written summary, a table and a CSV file.</p>
            </div>
            <ul className="grid gap-2.5 [grid-template-columns:repeat(auto-fit,minmax(min(14rem,100%),1fr))]">
              {WAYS.map((way) => {
                const inner = (
                  <>
                    <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--surface)] text-[var(--brand-text)]">
                      <way.icon className="size-5" strokeWidth={1.75} />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-bold underline-offset-4 group-hover:underline">
                        {way.id === "tables" && tables ? "Show the charts again" : way.label}
                      </span>
                      <span className="block text-sm text-[var(--muted-foreground)]">{way.helps}</span>
                    </span>
                  </>
                );
                const box =
                  "group flex h-full min-h-16 w-full items-start gap-3 rounded-[var(--radius-lg)] p-3 text-left ring-1 ring-[var(--border)] transition-shadow duration-[var(--duration-fast)] hover:shadow-[var(--shadow-1)] hover:ring-[var(--border-strong)]";
                return (
                  <li key={way.id}>
                    {way.id === "listen" ? (
                      <button
                        type="button"
                        className={box}
                        onClick={() => {
                          setPrefs({ readAloud: true });
                          window.setTimeout(() => speakFrom(document.getElementById("overview")), 60);
                        }}
                      >
                        {inner}
                      </button>
                    ) : way.id === "tables" ? (
                      <button type="button" aria-pressed={tables} className={box} onClick={() => setTables((value) => !value)}>
                        {inner}
                      </button>
                    ) : (
                      <a href={way.href} className={box}>
                        {inner}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>

          {/* Filters */}
          <form aria-label="Filters" onSubmit={(event) => event.preventDefault()} className="report-filters flex flex-col gap-3 rounded-[var(--radius-card)] bg-[var(--card)] p-4">
            <div className="flex flex-wrap items-end gap-3">
              <label className={LABEL}>
                Reporting period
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
              <label className={LABEL}>
                Region
                <span className="relative block">
                  <select value={region} onChange={(event) => setRegion(event.target.value)} className={SELECT}>
                    <option value="all">All regions</option>
                    {MEMBERS_BY_REGION.map((option) => (
                      <option key={option.label} value={option.label}>{option.label}</option>
                    ))}
                  </select>
                  <MapPin aria-hidden="true" className="pointer-events-none absolute left-[0.9375rem] top-[0.8125rem] size-[1.125rem] text-[var(--brand-text)]" />
                </span>
              </label>
              <label className={LABEL}>
                Member type
                <span className="relative block">
                  <select value={memberType} onChange={(event) => setMemberType(event.target.value)} className={SELECT}>
                    <option value="all">All member types</option>
                    {MEMBERS_BY_TYPE.map((option) => (
                      <option key={option.label} value={option.label}>{option.label}</option>
                    ))}
                  </select>
                  <Building2 aria-hidden="true" className="pointer-events-none absolute left-[0.9375rem] top-[0.8125rem] size-[1.125rem] text-[var(--brand-text)]" />
                </span>
              </label>
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setPeriod("all");
                  setArea("all");
                  setSector("all");
                  setRegion("all");
                  setMemberType("all");
                }}
                className="rounded-[var(--radius-tile)] text-base font-bold text-[var(--highlight-text)]"
              >
                Reset filters
              </Button>
            </div>
            <p role="status" className="pl-1 text-sm text-[var(--muted-foreground)]">
              {`Showing ${periodLabel}, ${area === "all" ? "all impact areas" : `${AREAS.find((a) => a.id === area)?.label} only`}. Filters change the headline tiles and every chart at once. Website, partner and report-use charts have no member category, so they follow the period only.`}
              {categorised && view.active < 5 ? " This group is very small in the sample, so many figures round to zero." : ""}
            </p>
          </form>

          {/* At a glance */}
          <section aria-labelledby="glance-heading" className="report-glance flex flex-col gap-4 rounded-[var(--radius-card)] bg-[var(--brand-deep)] p-6 text-[var(--brand-foreground)]">
            <div className="flex items-center gap-3">
              <Tile icon={Zap} tone="highlight" />
              <div>
                <h2 id="glance-heading" className="text-2xl font-bold">At a glance</h2>
                <p className="mt-1 text-sm text-[var(--on-brand-muted)]">Four things to know about the full year, whatever the filters show.</p>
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

          {/* The same story in plain words, and in Kenyan Sign Language. */}
          <div id="plain-words" className="scroll-mt-28">
            <SignLanguageSummary id="plain-words-heading" title="This report in plain words">
              <p className="text-lg text-[var(--foreground)]">This is an Easy Read summary. It is also what the sign language video says.</p>
              <ul className="space-y-3 text-lg leading-relaxed text-[var(--foreground)]">
                {PLAIN_WORDS.map((line) => (
                  <li key={line.text} className="flex gap-3">
                    <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--surface)] text-[var(--brand-text)]">
                      <line.icon className="size-5" strokeWidth={1.75} />
                    </span>
                    <span>{line.text}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm">These numbers are samples for this demonstration.</p>
            </SignLanguageSummary>
          </div>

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
            {narrowed ? <p className="text-sm text-[var(--muted-foreground)]">Targets and year-on-year changes apply to the full, unfiltered year, so they are hidden while filters are on.</p> : null}
            <ul className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(15.625rem,100%),1fr))]">
              <li className="relative isolate flex flex-col gap-4 overflow-hidden rounded-[var(--radius-card)] bg-[var(--brand)] p-6 text-[var(--brand-foreground)] shadow-[var(--shadow-lift)]">
                <span aria-hidden="true" className="absolute -bottom-28 -right-20 -z-10 size-[13.75rem] rounded-full border-[1.75rem] border-[var(--on-brand-ring)]" />
                <div className="flex items-start justify-between">
                  <Tile icon={Users} tone="white" size="lg" />
                  {narrowed ? null : <Delta value={9.8} />}
                </div>
                <p className="font-bold">Active members</p>
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="font-title text-4xl font-bold leading-none">{count(view.active)}</span>
                  {narrowed ? null : <span className="text-sm text-[var(--on-brand-muted)]">vs previous period</span>}
                </div>
                <p className="text-sm">{ACTIVE_DESCRIPTION}</p>
                <p className="flex items-center gap-2 text-sm text-[var(--on-brand-muted)]">
                  <CalendarDays aria-hidden="true" className="size-4 shrink-0" />
                  {periodLabel}
                </p>
                {narrowed ? null : (
                  <div className="flex flex-col gap-2">
                    <ProgressBar pct={95} token="--on-brand-tile" track="bg-[var(--on-brand-ring)]" />
                    <span className="text-sm">95% of target (450)</span>
                  </div>
                )}
              </li>
              {KPIS.map((kpi) => (
                <Card as="li" key={kpi.id} className="flex flex-col gap-4">
                  <div className="flex items-start justify-between">
                    <Tile icon={KPI_ICONS[kpi.id]} size="lg" />
                    {narrowed ? null : <Delta value={kpi.delta} />}
                  </div>
                  <p className="font-bold">{kpi.label}</p>
                  <div className="flex flex-wrap items-baseline gap-3">
                    <span className="font-title text-4xl font-bold leading-none">{count(KPI_VALUES[kpi.id])}</span>
                    {narrowed ? null : <span className="text-sm text-[var(--muted-foreground)]">vs previous period</span>}
                  </div>
                  <p className="text-sm">{kpi.description}</p>
                  <p className="flex items-center gap-2 text-sm text-[var(--muted-foreground)]">
                    <CalendarDays aria-hidden="true" className="size-4 shrink-0" />
                    {periodLabel}
                  </p>
                  {narrowed ? null : (
                    <div className="flex flex-col gap-2">
                      <ProgressBar pct={kpi.pct} token={kpi.delta < 0 ? "--highlight" : "--data-2"} />
                      <span className="text-sm text-[var(--muted-foreground)]">{kpi.target}</span>
                    </div>
                  )}
                </Card>
              ))}
            </ul>
          </section>

          {/* Dashboard */}
          <section id="dashboard" data-report-section aria-labelledby="dashboard-heading" className="report-dashboard flex flex-col gap-4">
            <h2 id="dashboard-heading" className="text-2xl font-bold">Dashboard</h2>
            <p className="text-[var(--muted-foreground)]">How results change over time and who they reach. Every chart here follows the filters above.</p>

            <p id="trends-label" className={GROUP_LABEL}>Trends</p>
            <div role="group" aria-labelledby="trends-label" className="grid gap-6 lg:grid-cols-2">
              <Figure
                icon={TrendingUp}
                title="Members over time"
                summary={`Membership grew ${growth}% from ${firstMonth.month} to ${lastMonth.month}, from ${count(view.first)} to ${count(view.active)} members.`}
                csvName="kbdn-members-over-time.csv"
                table={{ headers: ["Month", "Total members"], rows: months.map((m) => [m.month, m.total]) }}
              >
                <MonthChart data={months.map((m) => ({ month: m.month, value: m.total }))} unit="members" shape="line" />
              </Figure>
              <Figure
                icon={UserPlus}
                title="New members by month"
                summary={`${count(view.fresh)} organisations joined in the period. ${topFresh.month} was the strongest month, with ${count(topFresh.fresh)}.`}
                csvName="kbdn-new-members-by-month.csv"
                table={{ headers: ["Month", "New members"], rows: months.map((m) => [m.month, m.fresh]) }}
              >
                <MonthChart data={months.map((m) => ({ month: m.month, value: m.fresh }))} unit="new members" shape="bars" />
              </Figure>
              <Figure
                icon={CalendarCheck}
                title="Events by month"
                summary={`${count(view.events)} trainings and events in the period. ${topEvents.month} was the busiest month, with ${topEvents.events}.`}
                csvName="kbdn-events-by-month.csv"
                table={{ headers: ["Month", "Trainings and events"], rows: months.map((m) => [m.month, m.events]) }}
              >
                <MonthChart data={months.map((m) => ({ month: m.month, value: m.events }))} unit="events" shape="bars" />
              </Figure>
              <Figure
                icon={Users}
                title="Participants by month"
                summary={`${count(view.people)} participants in the period. ${topPeople.month} drew the most, with ${count(topPeople.people)}.`}
                csvName="kbdn-participants-by-month.csv"
                table={{ headers: ["Month", "Participants"], rows: months.map((m) => [m.month, m.people]) }}
              >
                <MonthChart data={months.map((m) => ({ month: m.month, value: m.people }))} unit="participants" shape="line" />
              </Figure>
            </div>

            <p id="breakdowns-label" className={GROUP_LABEL}>Breakdowns</p>
            <div role="group" aria-labelledby="breakdowns-label" className="grid gap-6 lg:grid-cols-2">
              <Figure
                icon={Briefcase}
                title="Participants by sector"
                summary={`${topPeopleSector.label} has the most participants, with ${count(topPeopleSector.value)} of ${count(view.people)}.`}
                csvName="kbdn-participants-by-sector.csv"
                table={{ headers: ["Sector", "Participants"], rows: view.peopleBySector.map((row) => [row.label, row.value]) }}
              >
                <BarChart rows={view.peopleBySector} unit="participants" columns />
              </Figure>
              <Figure
                icon={MapPin}
                title="Members by region"
                summary={`${topRegion.label} has the most members, with ${count(topRegion.value)} of ${count(view.active)}.`}
                csvName="kbdn-members-by-region.csv"
                table={{ headers: ["Region", "Members"], rows: view.membersByRegion.map((row) => [row.label, row.value]) }}
              >
                <BarChart rows={view.membersByRegion} unit="members" />
              </Figure>
              <Figure
                icon={Building2}
                title="Members by member type"
                summary={`${topType.label} is the largest member type, with ${count(topType.value)} of ${count(view.active)} members.`}
                csvName="kbdn-members-by-type.csv"
                table={{ headers: ["Member type", "Members"], rows: view.membersByType.map((row) => [row.label, row.value]) }}
              >
                <BarChart rows={view.membersByType} unit="members" />
              </Figure>
              <Figure
                icon={Tags}
                title="Commitments by inclusion category"
                summary={`${topCategory.label} is the most common commitment, with ${count(topCategory.value)} of ${count(view.commitments)}.`}
                csvName="kbdn-commitments-by-category.csv"
                table={{ headers: ["Inclusion category", "Commitments"], rows: view.commitmentsByCategory.map((row) => [row.label, row.value]) }}
              >
                <BarChart rows={view.commitmentsByCategory} unit="commitments" />
              </Figure>
            </div>

            <p id="use-label" className={GROUP_LABEL}>How this report is used</p>
            <p className="flex items-start gap-2 text-sm text-[var(--muted-foreground)]">
              <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
              How this report could be used. The figures are invented: this demonstration tracks no visitors and sets no cookies.
            </p>
            <div role="group" aria-labelledby="use-label" className="grid gap-6 lg:grid-cols-2">
              <Figure
                icon={MousePointerClick}
                title="How this report is used"
                summary={`Sample figures: the report was opened ${count(view.views)} times. Filters were the most used tool, applied ${count(view.actions[0].value)} times, and charts were read as tables ${count(view.actions[1].value)} times.`}
                csvName="kbdn-report-use.csv"
                table={{ headers: ["Action", "Count"], rows: view.actions.map((row) => [row.label, row.value]) }}
              >
                <BarChart rows={view.actions} unit="times" />
              </Figure>
              <Figure
                icon={Eye}
                title="Most-read impact areas"
                summary="Sample figures: membership drew the largest share of reading, at 27%, followed by the workplan at 22%."
                csvName="kbdn-most-read-areas.csv"
                table={{ headers: ["Impact area", "Share of reading (%)", "Report views"], rows: view.reads.map((row) => [row.label, row.pct, row.value]) }}
              >
                <BarChart rows={view.reads.map((row) => ({ label: row.label, value: row.pct }))} unit="of reading" suffix="%" />
              </Figure>
            </div>
          </section>

          {/* 1 Membership */}
          {shows("membership") ? (
            <section id="membership" data-report-section aria-labelledby="membership-heading" className="report-area flex flex-col gap-6 pt-6">
              <AreaHeading id="membership-heading" number={1} icon={Users} title="Membership growth and engagement" lead="How is the network growing and how active are members?" />
              <Figure
                icon={Briefcase}
                title="Members by sector"
                summary={`${topSector.label} is the largest group shown, with ${count(topSector.value)} of the ${count(view.active)} active members.`}
                csvName="kbdn-members-by-sector.csv"
                table={{ headers: ["Sector", "Members"], rows: view.membersBySector.map((row) => [row.label, row.value]) }}
              >
                <BarChart rows={view.membersBySector} unit="members" columns />
              </Figure>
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
                  summary={`${count(view.people)} people took part across ${count(view.events)} sessions. ${topQuarter.quarter} was the busiest quarter shown, with ${count(topQuarter.people)} people across ${topQuarter.sessions} sessions.`}
                  csvName="kbdn-participants-by-quarter.csv"
                  table={{ headers: ["Quarter", "Participants", "Sessions"], rows: view.quarters.map((q) => [q.quarter, q.people, q.sessions]) }}
                >
                  <QuarterChart data={view.quarters} />
                </Figure>

                <Figure
                  icon={Accessibility}
                  title="Participants by profile"
                  summary={`Of ${count(view.people)} participants, 54% were women, 38% were persons with disabilities and 61% were member staff.`}
                  csvName="kbdn-participants-by-profile.csv"
                  table={{
                    headers: ["Group", "Share of participants (%)", "Participants"],
                    rows: view.profiles.flatMap((profile) => profile.parts.map((part) => [`${profile.title}: ${part.label}`, part.pct, part.value])),
                  }}
                >
                  <div className="flex flex-col gap-5">
                    {view.profiles.map((profile) => (
                      <div key={profile.title} className="flex flex-col gap-3">
                        <p className="text-sm font-extrabold">{profile.title}</p>
                        <div aria-hidden="true" className="flex h-3.5 gap-1">
                          {profile.parts.map((part, index) => (
                            <div key={part.label} className="chart-mark rounded-full" style={{ width: `${part.pct}%`, backgroundColor: `var(${["--data-1", "--data-4", "--data-6"][index]})` }} />
                          ))}
                        </div>
                        <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-[var(--muted-foreground)]">
                          {profile.parts.map((part, index) => (
                            <li key={part.label} className="flex items-center gap-2">
                              <Swatch token={["--data-1", "--data-4", "--data-6"][index]} />
                              {part.label} <strong className="text-[var(--foreground)]">{part.pct}%</strong>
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
                  summary={sector === "all" ? `${topCommitment.label} made the most of the ${count(view.commitments)} employer commitments, with ${count(topCommitment.value)}.` : `${sector} made ${count(view.commitments)} employer commitments in this view.`}
                  csvName="kbdn-commitments-by-sector.csv"
                  table={{ headers: ["Sector", "Commitments"], rows: view.commitmentsBySector.map((row) => [row.label, row.value]) }}
                >
                  <div className="flex flex-wrap items-center gap-6">
                    <Donut size={200} thickness={22} segments={sector === "all" ? view.commitmentsBySector : COMMITMENTS} centre={count(view.commitments)} caption="commitments" selected={sector === "all" ? undefined : sector} />
                    <ul className="flex flex-[1_1_12.5rem] flex-col gap-3">
                      {view.commitmentsBySector.map((row) => (
                        <li key={row.label} className="flex items-center gap-3">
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
                  summary={`${count(view.partnerTotal)} active partners at the end of the period. ${topPartner.label} is the largest group, with ${count(topPartner.value)}.`}
                  csvName="kbdn-partnerships.csv"
                  table={{ headers: ["Partner type", "Partners"], rows: view.partners.map((row) => [row.label, row.value]) }}
                >
                  <BarChart rows={view.partners} unit="partners" />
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
                  <FactCard key={item.label} icon={WEB_ICONS[index]} label={item.label} value={item.value} note="Full year, vs previous year" aside={<Delta value={item.delta} />} />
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
                      <li className="flex items-center gap-2"><span aria-hidden="true" className="chart-mark h-[3px] w-5 rounded-sm bg-[var(--data-2)]" />Visits (solid line, circles)</li>
                      <li className="flex items-center gap-2"><span aria-hidden="true" className="chart-mark h-0 w-5 border-t-[3px] border-dashed border-[var(--data-4)]" />Unique visitors (dashed line, squares)</li>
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
                  summary={`Of ${count(view.visits)} visits, search brings the most, at 46%, followed by direct visits at 28%.`}
                  csvName="kbdn-traffic-sources.csv"
                  table={{ headers: ["Source", "Share of visits (%)", "Visits"], rows: TRAFFIC.map((row) => [row.label, row.value, Math.round((view.visits * row.value) / 100)]) }}
                >
                  <BarChart rows={[...TRAFFIC]} unit="of visits" suffix="%" />
                </Figure>
                <Figure
                  icon={Monitor}
                  title="Devices"
                  summary={`Of ${count(view.visits)} visits, most use a phone: 64% on mobile, 31% on desktop and 5% on tablet.`}
                  csvName="kbdn-devices.csv"
                  table={{ headers: ["Device", "Share of visits (%)", "Visits"], rows: DEVICES.map((row) => [row.label, row.value, Math.round((view.visits * row.value) / 100)]) }}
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
                <p className="mt-1 text-[var(--muted-foreground)]">Briefs, lessons and impact stories, each linked to the indicator it relates to.</p>
              </div>
            </div>
            <div className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(16.25rem,100%),1fr))]">
              {LEARNING.map((item) => {
                const onBrand = item.tone === "next";
                const Icon = LEARNING_ICONS[item.tone];
                return (
                  <article key={item.title} className={`flex flex-col gap-3 rounded-[var(--radius-card)] p-6 ${onBrand ? "bg-[var(--brand-deep)] text-[var(--brand-foreground)]" : "bg-[var(--card)]"}`}>
                    <p className={`text-xs font-extrabold uppercase tracking-[0.06em] ${onBrand ? "text-[var(--on-brand-muted)]" : "text-[var(--muted-foreground)]"}`}>{item.kind}</p>
                    <Pill tone={item.tone} className="self-start text-xs uppercase tracking-[0.06em]">
                      <Icon aria-hidden="true" className="size-[0.9375rem]" />
                      {item.tag}
                    </Pill>
                    <h3 className="text-xl font-bold leading-[1.3]">{item.title}</h3>
                    <p className={onBrand ? "text-[var(--on-brand-muted)]" : "text-[var(--muted-foreground)]"}>{item.text}</p>
                    <div className="mt-auto flex flex-col items-start">
                      <a href={`#${item.indicator.target}`} onClick={() => reveal(item.indicator.target)} className={`inline-flex min-h-11 items-center font-bold underline underline-offset-4 ${onBrand ? "" : "text-[var(--brand-text)]"}`}>
                        Related indicator: {item.indicator.label}
                      </a>
                      <Link href={item.link.href} className={`inline-flex min-h-11 items-center font-bold underline underline-offset-4 ${onBrand ? "" : "text-[var(--brand-text)]"}`}>
                        {item.link.label}
                        <span className="sr-only"> about {item.title.toLowerCase()}</span>
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Definitions */}
          <section id="definitions" aria-labelledby="definitions-heading" className="report-definitions pt-6">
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
