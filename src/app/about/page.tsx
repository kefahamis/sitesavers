import type { Metadata } from "next";

import { PageHeader, Section, SectionHeading } from "@/components/site/page-shell";

export const metadata: Metadata = {
  title: "About",
  description: "Who the Kenya Business and Disability Network is, how it is governed and who runs it.",
};

const GOVERNANCE = [
  { role: "Steering committee", body: "Nine member employers elected for two-year terms, chaired by a member rather than the secretariat." },
  { role: "Secretariat", body: "A small team hosted within the Federation of Kenya Employers, responsible for delivery and reporting." },
  { role: "Technical partners", body: "The ILO Global Business and Disability Network and Sightsavers provide technical support." },
  { role: "Member working groups", body: "Open to any member. Current groups cover recruitment, built environment and digital accessibility." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="An employer network, run by its members"
        lead="KBDN exists because employers asked for a place to work this out together rather than one organisation at a time."
      />

      <Section labelledBy="mission-heading">
        <SectionHeading id="mission-heading" title="What we are for" />
        <div className="prose-measure mt-6 space-y-4 text-lg text-[var(--muted-foreground)]">
          <p>
            About one in seven people has a disability. Most are shut out of formal employment
            not by their disability but by a hiring process that never considered them — an
            advert that demands a driving licence for a desk job, an interview on a first floor
            with no lift, a form that cannot be completed with a screen reader.
          </p>
          <p>
            Those are employer problems, and they have employer solutions. The network&apos;s job
            is to make those solutions ordinary: shared, documented, and cheap enough that no
            employer can say it was too hard.
          </p>
        </div>
      </Section>

      <Section labelledBy="governance-heading" tinted>
        <SectionHeading
          id="governance-heading"
          title="How the network is governed"
          lead="Members decide; the secretariat delivers."
        />
        <dl className="mt-10 grid gap-5 sm:grid-cols-2">
          {GOVERNANCE.map((item) => (
            <div
              key={item.role}
              className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] p-6"
            >
              <dt className="text-lg font-semibold">{item.role}</dt>
              <dd className="mt-2 text-[var(--muted-foreground)]">{item.body}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
