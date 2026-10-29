import type { Metadata } from "next";
import { BookOpen, Clock, Handshake, LineChart, Users } from "lucide-react";

import { CardTitle, ContentCard, IconTile, PageHeader, Section, SectionHeading } from "@/components/site/page-shell";
import { MEMBERS } from "@/data/content";
import { PHOTOS } from "@/data/media";
import { ApplicationForm } from "@/features/membership/application-form";

export const metadata: Metadata = {
  title: "Membership",
  description:
    "What membership of the Kenya Business and Disability Network commits you to, what you get, and how to apply.",
};

const BENEFITS = [
  {
    icon: Users,
    title: "A peer group that has done it",
    body: "Working groups where HR and facilities leads compare what they tried, including what failed and what it cost.",
  },
  {
    icon: BookOpen,
    title: "Tools you can use on Monday",
    body: "Toolkits, policy templates and advert wording you can adapt rather than commission.",
  },
  {
    icon: LineChart,
    title: "A benchmark to be measured against",
    body: "An annual self-assessment against the charter, and your position against comparable employers.",
  },
  {
    icon: Handshake,
    title: "A seat at the policy table",
    body: "Collective submissions to government on regulation that affects employers directly.",
  },
];

const STEPS = [
  {
    title: "Send the application",
    body: "The form below takes about five minutes. The secretariat replies within five working days.",
  },
  {
    title: "Have a conversation",
    body: "A short call to understand where your organisation is starting from. Nothing is assessed or scored at this stage.",
  },
  {
    title: "Sign the charter",
    body: "You commit to the charter's principles and to one public commitment in your first year. Membership begins from signing.",
  },
];

export default function MembershipPage() {
  return (
    <>
      <PageHeader
        eyebrow="Membership"
        title="Join employers who are getting this right"
        lead="Membership is open to any employer operating in Kenya. It is not a certificate and it is not a donation — it is a commitment to change something, and to say publicly what you changed."
        photo={PHOTOS.handshake}
      />

      <Section labelledBy="benefits-heading" className="membership-benefits">
        <SectionHeading id="benefits-heading" eyebrow="Why join" title="What membership gives you" align="center" />
        <ul className="membership-benefits__list mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((benefit) => (
            <li key={benefit.title}>
              <ContentCard className="membership-benefits__card h-full">
                <IconTile tone="highlight">
                  <benefit.icon className="size-9" strokeWidth={1.5} />
                </IconTile>
                <div className="mt-6">
                  <CardTitle>{benefit.title}</CardTitle>
                </div>
                <p className="mt-4 text-[var(--muted-foreground)]">{benefit.body}</p>
              </ContentCard>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="steps-heading" tinted className="membership-steps">
        <SectionHeading
          id="steps-heading"
          eyebrow="How joining works"
          title="Three steps, and you know where you stand after the first"
          align="center"
        />
        <ol className="membership-steps__list mt-12 grid gap-7 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <li key={step.title}>
              <ContentCard className="membership-steps__card h-full text-center">
                {/* The list is ordered, so the number is a visual echo of it. */}
                <span
                  aria-hidden="true"
                  className="mx-auto grid h-14 w-14 place-items-center rounded-b-[var(--radius)] border-t-[3px] border-[var(--highlight)] bg-[var(--surface)] font-display text-2xl font-bold tabular-nums"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 text-2xl font-bold">{step.title}</h3>
                <p className="mt-3 text-[var(--muted-foreground)]">{step.body}</p>
              </ContentCard>
            </li>
          ))}
        </ol>
      </Section>

      <Section labelledBy="members-heading" className="membership-members">
        <SectionHeading
          id="members-heading"
          eyebrow="Our members"
          title="Every member publishes a commitment"
          lead="Membership you cannot check is not worth much, so each member's current commitment is listed here."
        />
        <div id="members" className="membership-members__table mt-12 overflow-hidden rounded-[var(--radius-2xl)] bg-[var(--card)] shadow-[var(--shadow-2)] ring-1 ring-[var(--border)]">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">
                Member organisations, their sector, region, year joined and current public
                commitment.
              </caption>
              <thead className="bg-[var(--brand-deep)] text-[var(--brand-foreground)]">
                <tr>
                  <th scope="col" className="px-5 py-4 font-semibold">Organisation</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Sector</th>
                  <th scope="col" className="hidden px-5 py-4 font-semibold md:table-cell">Region</th>
                  <th scope="col" className="hidden px-5 py-4 font-semibold sm:table-cell">Joined</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Public commitment</th>
                </tr>
              </thead>
              <tbody>
                {MEMBERS.map((member) => (
                  <tr key={member.id} className="border-b border-[var(--border)] align-top last:border-b-0 even:bg-[var(--surface)]">
                    <th scope="row" className="px-5 py-4 font-semibold">{member.name}</th>
                    <td className="px-5 py-4 text-[var(--muted-foreground)]">{member.sector}</td>
                    <td className="hidden px-5 py-4 text-[var(--muted-foreground)] md:table-cell">{member.region}</td>
                    <td className="hidden px-5 py-4 tabular-nums text-[var(--muted-foreground)] sm:table-cell">{member.joined}</td>
                    <td className="px-5 py-4">{member.commitment}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      <Section labelledBy="apply-heading" tinted className="membership-apply">
        <div id="apply" className="scroll-mt-28">
          <SectionHeading
            id="apply-heading"
            eyebrow="Apply"
            title="Membership application"
            lead="Required fields are marked. Nothing here asks for an identity number, and no decision is made by this form."
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--highlight)] px-4 py-2 text-sm font-bold text-[var(--highlight-ink)]">
              <Clock aria-hidden="true" className="size-4" />
              Takes about five minutes
            </span>
          </SectionHeading>
          <ContentCard className="membership-apply__form mt-12 sm:p-10">
            <ApplicationForm />
          </ContentCard>
        </div>
      </Section>
    </>
  );
}
