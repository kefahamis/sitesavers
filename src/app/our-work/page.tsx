import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader, Section, SectionHeading } from "@/components/site/page-shell";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Our work",
  description: "The network's programmes, advocacy and case studies.",
};

const PROGRAMMES = [
  {
    title: "Disability-confident recruitment",
    status: "Running",
    body: "Reviewing member job adverts and hiring processes, and rewriting the parts that screen people out before anyone reads a CV.",
    outcome: "60 adverts reviewed across 11 members in 2026.",
  },
  {
    title: "Accessible workplaces",
    status: "Running",
    body: "A shared audit standard for premises and digital systems, with members auditing each other rather than buying a consultant each.",
    outcome: "19 sites audited, 14 with remediation under way.",
  },
  {
    title: "Supported employment pathways",
    status: "Piloting",
    body: "Structured routes into work for people who need a job coach, built with organisations of persons with disabilities.",
    outcome: "Two members piloting; 30 roles in scope.",
  },
  {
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
      />

      <Section labelledBy="programmes-heading">
        <SectionHeading id="programmes-heading" title="Programmes" />
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {PROGRAMMES.map((programme) => (
            <li
              key={programme.title}
              className="flex flex-col rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] p-6 shadow-[var(--shadow-1)]"
            >
              <Badge variant="secondary" className="w-fit">{programme.status}</Badge>
              <h3 className="mt-4 text-xl font-semibold">{programme.title}</h3>
              <p className="mt-3 flex-1 text-[var(--muted-foreground)]">{programme.body}</p>
              <p className="mt-5 border-t border-[var(--border)] pt-4 text-sm font-medium">
                {programme.outcome}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tinted labelledBy="evidence-heading">
        <SectionHeading
          id="evidence-heading"
          title="Where the evidence lives"
          lead="Programme results feed the same indicators published on the dashboard, so nothing is claimed here that is not counted there."
        />
        <p className="mt-6">
          <Link href="/impact" className="font-medium text-[var(--primary)] underline underline-offset-4">
            Open the impact and learning dashboard
          </Link>
        </p>
      </Section>
    </>
  );
}
