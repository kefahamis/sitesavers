import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Building2, HandCoins, Handshake, Landmark, UsersRound } from "lucide-react";

import { CardTitle, ContentCard, CtaPanel, IconTile, PageHeader, Section, SectionHeading } from "@/components/site/page-shell";
import { Button } from "@/components/ui/button";
import { MEMBER_LOGOS, PHOTOS } from "@/data/media";
import { PARTNERS, type Partner } from "@/data/more-content";

export const metadata: Metadata = {
  title: "Partners and stakeholders",
  description: "The organisations the network works with, and what each one does.",
};

const ICONS: Record<Partner["type"], typeof Handshake> = {
  Host: Building2,
  "Technical partner": Handshake,
  "Funding partner": HandCoins,
  "Organisation of persons with disabilities": UsersRound,
  Government: Landmark,
};

export default function PartnersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Partners"
        title="Partners and stakeholders"
        lead="The network is run by employers, and shaped by persons with disabilities and the organisations that represent them. These are the organisations it works with, and what each one does."
        photo={PHOTOS.handshake}
      />

      <Section labelledBy="partners-heading" tinted className="partners-list">
        <SectionHeading id="partners-heading" eyebrow="Who we work with" title="Partners and their roles" align="center" />
        <ul className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {PARTNERS.map((partner) => {
            const Icon = ICONS[partner.type];
            return (
              <li key={partner.name}>
                <ContentCard className="h-full">
                  <IconTile>
                    <Icon className="size-9" strokeWidth={1.5} />
                  </IconTile>
                  <p className="mt-6 text-sm font-semibold uppercase tracking-wide text-[var(--highlight-text)]">{partner.type}</p>
                  <div className="mt-2">
                    <CardTitle>{partner.name}</CardTitle>
                  </div>
                  <p className="mt-4 text-[var(--muted-foreground)]">{partner.role}</p>
                </ContentCard>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section labelledBy="logos-heading" className="partners-logos">
        <SectionHeading
          id="logos-heading"
          eyebrow="Members and partners"
          title="Organisations on the network's current site"
          lead="Shown as the network's current website lists them. Each logo is named for screen readers."
          align="center"
        />
        <ul className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
          {MEMBER_LOGOS.map((logo) => (
            <li key={logo.src} className="relative h-28 overflow-hidden rounded-[var(--radius-xl)] bg-white ring-1 ring-[var(--border)]">
              {/* Logos stay on white, as in the footer, so their own colours keep their contrast. */}
              <Image src={logo.src} alt={logo.name} fill sizes="(max-width: 640px) 50vw, 12rem" className="object-contain p-4" />
            </li>
          ))}
        </ul>
      </Section>

      <CtaPanel
        id="partner-cta-heading"
        eyebrow="Work with us"
        title="Partner with the network"
        body="Organisations of persons with disabilities, training providers and development partners are welcome. Tell us what you would like to do together."
        action={
          <Button asChild size="pill" variant="highlight">
            <Link href="/contact#enquiry">
              Contact the secretariat
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </Button>
        }
      />
    </>
  );
}
