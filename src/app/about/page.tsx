import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CircleCheck, Handshake, Landmark, UsersRound, Wrench } from "lucide-react";

import {
  CardTitle,
  ContentCard,
  CtaPanel,
  IconTile,
  PageHeader,
  Section,
  SectionHeading,
} from "@/components/site/page-shell";
import { SignLanguageSummary } from "@/components/site/sign-language-summary";
import { Button } from "@/components/ui/button";
import { PHOTOS } from "@/data/media";
import { Team } from "@/features/home/sections-middle";

export const metadata: Metadata = {
  title: "About",
  description: "Who the Kenya Business and Disability Network is, how it is governed and who runs it.",
};

const GOVERNANCE = [
  {
    icon: Landmark,
    role: "Steering committee",
    body: "Nine member employers elected for two-year terms, chaired by a member rather than the secretariat.",
  },
  {
    icon: UsersRound,
    role: "Secretariat",
    body: "A small team hosted within the Federation of Kenya Employers, responsible for delivery and reporting.",
  },
  {
    icon: Handshake,
    role: "Technical partners",
    body: "The ILO Global Business and Disability Network and Sightsavers provide technical support.",
  },
  {
    icon: Wrench,
    role: "Member working groups",
    body: "Open to any member. Current groups cover recruitment, built environment and digital accessibility.",
  },
];

const PRINCIPLES = [
  "Employer problems have employer solutions.",
  "What works is shared, documented and cheap to copy.",
  "Every commitment is published, so it can be checked.",
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="An employer network, run by its members"
        lead="KBDN exists because employers asked for a place to work this out together rather than one organisation at a time."
        photo={PHOTOS.groupSelfie}
      />

      <Section labelledBy="mission-heading" className="about-purpose">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_minmax(0,32rem)] lg:gap-20">
          <div>
            <SectionHeading id="mission-heading" eyebrow="Our purpose" title="What we are for" />
            <div className="mt-6 space-y-4 text-lg text-[var(--muted-foreground)]">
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
            <ul className="about-purpose__principles mt-7 space-y-3 border-t border-[var(--border)] pt-7">
              {PRINCIPLES.map((principle) => (
                <li key={principle} className="flex items-start gap-3 font-medium">
                  <CircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[var(--highlight-text)]" />
                  {principle}
                </li>
              ))}
            </ul>
          </div>
          <div className="about-purpose__photos grid grid-cols-2 gap-5">
            <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-[var(--radius-2xl)]">
              <Image src={PHOTOS.tableCheer.src} alt={PHOTOS.tableCheer.alt} fill sizes="(max-width: 1024px) 100vw, 32rem" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-[var(--radius-2xl)]">
              <Image src={PHOTOS.roundtable.src} alt={PHOTOS.roundtable.alt} fill sizes="16rem" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-[var(--radius-2xl)]">
              <Image src={PHOTOS.speakers.src} alt={PHOTOS.speakers.alt} fill sizes="16rem" className="object-cover" />
            </div>
          </div>
        </div>
      </Section>

      <Section labelledBy="governance-heading" tinted className="about-governance">
        <SectionHeading
          id="governance-heading"
          eyebrow="Governance"
          title="How the network is governed"
          lead="Members decide; the secretariat delivers."
          align="center"
        />
        <ul className="about-governance__list mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {GOVERNANCE.map((item) => (
            <li key={item.role}>
              <ContentCard className="about-governance__card h-full">
                <IconTile>
                  <item.icon className="size-9" strokeWidth={1.5} />
                </IconTile>
                <div className="mt-6">
                  <CardTitle>{item.role}</CardTitle>
                </div>
                <p className="mt-4 text-[var(--muted-foreground)]">{item.body}</p>
              </ContentCard>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="about-formats">
        <SignLanguageSummary id="about-ksl-heading" title="About the network, in Kenyan Sign Language">
          <p>
            The Kenya Business and Disability Network is a group of employers. They work together so
            that persons with disabilities can get jobs, keep them and grow in them. Members share what
            works, sign a charter, and publish one commitment each year.
          </p>
          <p className="flex flex-wrap gap-x-6 gap-y-2">
            <Link className="font-semibold text-[var(--primary)] underline underline-offset-4" href="/easy-read">
              Read this in Easy Read
            </Link>
            <Link className="font-semibold text-[var(--primary)] underline underline-offset-4" href="/partners">
              See who the network works with
            </Link>
          </p>
        </SignLanguageSummary>
      </Section>

      <Team showLink={false} />

      <CtaPanel
        id="about-join-heading"
        eyebrow="Join the network"
        title="Add your organisation to the list"
        body="Membership is open to any employer operating in Kenya. It starts with a five-minute application."
        action={
          <Button asChild size="pill" variant="highlight">
            <Link href="/membership#apply">
              Apply for membership
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </Button>
        }
      />
    </>
  );
}
