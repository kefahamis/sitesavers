import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CircleCheck, Landmark, Route, ScanSearch, UserCheck } from "lucide-react";

import {
  CardTitle,
  ContentCard,
  CtaPanel,
  IconTile,
  PageHeader,
  Section,
  SectionHeading,
} from "@/components/site/page-shell";
import { Button } from "@/components/ui/button";
import { PHOTOS } from "@/data/media";
import { CASE_STUDIES } from "@/data/more-content";

export const metadata: Metadata = {
  title: "Our work",
  description: "The network's programmes, advocacy and case studies.",
};

const PROGRAMMES = [
  {
    icon: UserCheck,
    title: "Disability-confident recruitment",
    status: "Running",
    body: "Reviewing member job adverts and hiring processes, and rewriting the parts that screen people out before anyone reads a CV.",
    outcome: "60 adverts reviewed across 11 members in 2026.",
  },
  {
    icon: ScanSearch,
    title: "Accessible workplaces",
    status: "Running",
    body: "A shared audit standard for premises and digital systems, with members auditing each other rather than buying a consultant each.",
    outcome: "19 sites audited, 14 with remediation under way.",
  },
  {
    icon: Route,
    title: "Supported employment pathways",
    status: "Piloting",
    body: "Structured routes into work for people who need a job coach, built with organisations of persons with disabilities.",
    outcome: "Two members piloting; 30 roles in scope.",
  },
  {
    icon: Landmark,
    title: "Policy and advocacy",
    status: "Ongoing",
    body: "Collective employer submissions on regulation, and practical input on what is workable for smaller employers.",
    outcome: "Three submissions made in the last 18 months.",
  },
];

export default function OurWorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our work"
        title="Four programmes, each with something to show for it"
        lead="The network runs a small number of things properly rather than many things loosely. Each programme states what it has produced so far."
        photo={PHOTOS.stagePanel}
      />

      <Section labelledBy="programmes-heading" tinted className="work-programmes">
        <SectionHeading
          id="programmes-heading"
          eyebrow="What we do"
          title="Programmes"
          lead="Status, what each programme does, and what it has produced so far."
          align="center"
        />
        <ul className="work-programmes__list mt-12 grid gap-7 md:grid-cols-2">
          {PROGRAMMES.map((programme) => (
            <li key={programme.title}>
              <ContentCard className="work-programmes__card flex h-full flex-col">
                <div className="flex items-start justify-between gap-4">
                  <IconTile>
                    <programme.icon className="size-9" strokeWidth={1.5} />
                  </IconTile>
                  <span className="rounded-full bg-[var(--highlight)] px-3.5 py-1 text-sm font-bold text-[var(--highlight-ink)]">
                    <span className="sr-only">Status: </span>
                    {programme.status}
                  </span>
                </div>
                <div className="mt-6">
                  <CardTitle>{programme.title}</CardTitle>
                </div>
                <p className="mt-4 flex-1 text-[var(--muted-foreground)]">{programme.body}</p>
                <p className="mt-6 flex items-start gap-3 rounded-[var(--radius-lg)] bg-[var(--surface)] p-4 font-semibold">
                  <CircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[var(--highlight-text)]" />
                  {programme.outcome}
                </p>
              </ContentCard>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="case-studies-heading" className="work-cases">
        <div id="case-studies" className="scroll-mt-28">
          <SectionHeading
            id="case-studies-heading"
            eyebrow="Case studies"
            title="What members changed, and what happened"
            lead="Sample case studies from invented member employers. Each says what the problem was, what changed, the result, and what the member would tell another employer."
          />
        </div>
        <ul className="work-cases__list mt-12 grid gap-7 lg:grid-cols-3">
          {CASE_STUDIES.map((study) => (
            <li key={study.id}>
              <article aria-labelledby={`${study.id}-title`} className="work-cases__card flex h-full flex-col rounded-[var(--radius-2xl)] bg-[var(--card)] p-7 shadow-[var(--shadow-2)] ring-1 ring-[var(--border)]">
                <p className="text-sm font-semibold uppercase tracking-wide text-[var(--highlight-text)]">
                  {study.member} · {study.sector}
                </p>
                <h3 id={`${study.id}-title`} className="scroll-mt-32 mt-3 text-2xl font-bold leading-snug">
                  {study.title}
                </h3>
                <dl className="mt-5 flex-1 space-y-4">
                  {[
                    ["The problem", study.challenge],
                    ["What changed", study.change],
                    ["The result", study.result],
                  ].map(([term, text]) => (
                    <div key={term}>
                      <dt className="font-semibold">{term}</dt>
                      <dd className="mt-1 text-[var(--muted-foreground)]">{text}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-6 rounded-[var(--radius-lg)] bg-[var(--surface)] p-4 font-semibold">
                  <span className="sr-only">Lesson for other employers: </span>
                  &ldquo;{study.learning}&rdquo;
                </p>
              </article>
            </li>
          ))}
        </ul>
      </Section>

      <CtaPanel
        id="evidence-heading"
        eyebrow="Where the evidence lives"
        title="Every result here is counted on the dashboard"
        body="Programme results feed the same indicators published on the dashboard, so nothing is claimed here that is not counted there."
        action={
          <Button asChild size="pill" variant="highlight">
            <Link href="/impact">
              Open the impact and learning dashboard
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </Button>
        }
      />
    </>
  );
}
