import type { Metadata } from "next";
import Link from "next/link";

import { Container, PageHeader, Section, SectionHeading } from "@/components/site/page-shell";
import { Badge } from "@/components/ui/badge";
import { HEADLINE_INDICATORS, LEARNING_BRIEFS } from "@/data/indicators";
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
      />

      <Section labelledBy="headline-heading">
        <SectionHeading
          id="headline-heading"
          title="Headline indicators"
          lead="The four figures the secretariat reports to the steering committee every quarter."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {HEADLINE_INDICATORS.map((indicator) => (
            <StatTile key={indicator.id} indicator={indicator} />
          ))}
        </div>
      </Section>

      <Section labelledBy="dashboard-heading" tinted>
        <SectionHeading
          id="dashboard-heading"
          title="Performance dashboard"
          lead="Set the reporting period once and every chart follows. Each chart can be read as a table instead, and the data behind it downloaded."
        />
        <div className="mt-10">
          <ImpactDashboard />
        </div>
      </Section>

      <Section labelledBy="learning-heading">
        <SectionHeading
          id="learning-heading"
          eyebrow="Learning"
          title="What the numbers taught us"
          lead="Each brief is tied to the indicator it came from, so a figure and the thinking behind it stay together."
        />
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {LEARNING_BRIEFS.map((brief) => (
            <li
              key={brief.id}
              className="flex flex-col rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] p-6 shadow-[var(--shadow-1)]"
            >
              <Badge variant="secondary" className="w-fit">
                {brief.relatedIndicator}
              </Badge>
              <h3 className="mt-4 text-lg font-semibold">
                <Link href="/impact" className="underline-offset-4 hover:underline">
                  {brief.title}
                </Link>
              </h3>
              <p className="mt-3 flex-1 text-sm text-[var(--muted-foreground)]">{brief.summary}</p>
              <p className="mt-5 text-sm text-[var(--muted-foreground)]">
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
            </li>
          ))}
        </ul>
      </Section>

      <Container className="pb-20">
        <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
          <h2 className="text-xl font-semibold">How this dashboard is kept up to date</h2>
          <div className="prose-measure mt-4 space-y-3 text-[var(--muted-foreground)]">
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
      </Container>
    </>
  );
}
