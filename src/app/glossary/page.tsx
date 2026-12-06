import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader, Section, SectionHeading } from "@/components/site/page-shell";
import { DEFINITIONS } from "@/data/impact-report";
import { PHOTOS } from "@/data/media";
import { INCLUSION_TERMS } from "@/data/more-content";

export const metadata: Metadata = {
  title: "Glossary",
  description: "Disability-inclusion and reporting terms used on this site, in plain language.",
};

const slug = (term: string) => term.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function TermList({ terms }: { terms: readonly { term: string; text: string }[] }) {
  return (
    <dl className="glossary__list mt-10 grid gap-5 md:grid-cols-2">
      {[...terms]
        .sort((a, b) => a.term.localeCompare(b.term))
        .map((item) => (
          <div key={item.term} id={slug(item.term)} className="scroll-mt-32 rounded-[var(--radius-xl)] bg-[var(--card)] p-6 ring-1 ring-[var(--border)]">
            <dt className="text-xl font-bold">{item.term}</dt>
            <dd className="mt-2 text-[var(--muted-foreground)]">{item.text}</dd>
          </div>
        ))}
    </dl>
  );
}

/**
 * One glossary for the whole site. The reporting terms are the same list the
 * Impact report shows under its charts, imported rather than copied, so the two
 * never disagree.
 */
export default function GlossaryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Glossary"
        title="What the words mean"
        lead="The terms used on this site, in plain language. If a word here is still unclear, tell us and we will rewrite it."
        photo={PHOTOS.listening}
      />

      <Section labelledBy="inclusion-terms-heading" tinted className="glossary">
        <SectionHeading id="inclusion-terms-heading" eyebrow="Disability inclusion" title="Inclusion terms" />
        <TermList terms={INCLUSION_TERMS} />
      </Section>

      <Section labelledBy="report-terms-heading" className="glossary">
        <SectionHeading
          id="report-terms-heading"
          eyebrow="Reporting"
          title="Terms used in the Impact report"
          lead="How each figure on the performance and learning dashboard is counted, and where it comes from."
        />
        <TermList terms={DEFINITIONS} />
        <p className="mt-10 text-lg">
          <Link className="font-semibold text-[var(--primary)] underline underline-offset-4" href="/impact">
            Open the Impact report
          </Link>
        </p>
      </Section>
    </>
  );
}
