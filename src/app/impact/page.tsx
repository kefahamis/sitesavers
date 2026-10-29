import type { Metadata } from "next";
import { BookOpenText, Clock, ShieldCheck } from "lucide-react";

import { CardTitle, ContentCard, IconTile, PageHeader, Section, SectionHeading } from "@/components/site/page-shell";
import { HEADLINE_INDICATORS, LEARNING_BRIEFS } from "@/data/indicators";
import { PHOTOS } from "@/data/media";
import { ImpactDashboard } from "@/features/impact/impact-dashboard";
import { StatTile } from "@/features/impact/stat-tile";

export const metadata: Metadata = {
  title: "Impact and learning",
  description:
    "What the network has achieved, what it has learned, and the numbers behind both — with every chart available as a table and a CSV download.",
};

export default function ImpactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Impact and learning"
        title="What the network has changed, and what it has learned"
        lead="Members report against a shared set of indicators each quarter. The figures below are published as they are reported, including where progress is slower than we would like."
        photo={PHOTOS.mingle}
      />

      <Section labelledBy="headline-heading" className="impact-headline">
        <SectionHeading
          id="headline-heading"
          eyebrow="This quarter"
          title="Headline indicators"
          lead="The four figures the secretariat reports to the steering committee every quarter."
        />
        <div className="impact-headline__tiles mt-12 grid gap-7 sm:grid-cols-2 xl:grid-cols-4">
          {HEADLINE_INDICATORS.map((indicator) => (
            <StatTile key={indicator.id} indicator={indicator} />
          ))}
        </div>
      </Section>

      <Section labelledBy="dashboard-heading" tinted className="impact-dashboard">
        <SectionHeading
          id="dashboard-heading"
          eyebrow="Performance"
          title="Performance dashboard"
          lead="Set the reporting period once and every chart follows. Each chart can be read as a table instead, and the data behind it downloaded."
        />
        <div className="mt-12">
          <ImpactDashboard />
        </div>
      </Section>

      <Section labelledBy="learning-heading" className="impact-learning">
        <SectionHeading
          id="learning-heading"
          eyebrow="Learning"
          title="What the numbers taught us"
          lead="Each brief is tied to the indicator it came from, so a figure and the thinking behind it stay together."
          align="center"
        />
        <ul className="impact-learning__list mt-12 grid gap-7 md:grid-cols-3">
          {LEARNING_BRIEFS.map((brief) => (
            <li key={brief.id}>
              <ContentCard className="impact-learning__card flex h-full flex-col">
                <div className="flex items-start justify-between gap-4">
                  <IconTile>
                    <BookOpenText className="size-9" strokeWidth={1.5} />
                  </IconTile>
                  <span className="rounded-full bg-[var(--highlight)] px-3.5 py-1 text-sm font-bold text-[var(--highlight-ink)]">
                    {brief.relatedIndicator}
                  </span>
                </div>
                <div className="mt-6">
                  <CardTitle>{brief.title}</CardTitle>
                </div>
                <p className="mt-4 flex-1 text-[var(--muted-foreground)]">{brief.summary}</p>
                <p className="mt-6 flex items-center gap-2 border-t border-[var(--border)] pt-4 text-sm text-[var(--muted-foreground)]">
                  <Clock aria-hidden="true" className="size-4 text-[var(--highlight-text)]" />
                  <time dateTime={brief.published}>
                    {new Date(brief.published).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </time>
                  {" · "}
                  {brief.readingMinutes} minute read
                </p>
              </ContentCard>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="upkeep-heading" tinted className="impact-upkeep">
        <div className="relative isolate overflow-hidden rounded-[var(--radius-2xl)] bg-[var(--brand-deep)] p-8 text-[var(--brand-foreground)] sm:p-12">
          <div aria-hidden="true" className="absolute -right-20 -top-20 -z-10 size-64 rounded-full bg-[var(--brand)]" />
          <div className="flex flex-col gap-8 md:flex-row md:items-start">
            <IconTile tone="highlight">
              <ShieldCheck className="size-9" strokeWidth={1.5} />
            </IconTile>
            <div className="max-w-[46rem]">
              <h2 id="upkeep-heading" className="text-3xl font-extrabold tracking-tight">
                How this dashboard is kept up to date
              </h2>
              <div className="mt-4 space-y-3 text-[var(--brand-foreground)]/90">
                <p>
                  An administrator enters each quarter&apos;s figures through a form in the content
                  management system, or uploads a spreadsheet and corrects anything the import
                  flags. Figures save as a draft and go live only after a second person reviews
                  them.
                </p>
                <p>
                  No developer is involved in a reporting round, and no figure appears here that a
                  named person has not signed off.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
