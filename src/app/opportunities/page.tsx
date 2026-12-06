import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { CtaPanel, PageHeader, Section, SectionHeading } from "@/components/site/page-shell";
import { Button } from "@/components/ui/button";
import { PHOTOS } from "@/data/media";
import { OpportunityBoard } from "@/features/opportunities/opportunity-board";

export const metadata: Metadata = {
  title: "Opportunities",
  description: "Internships, jobs, apprenticeships and mentoring from member employers, with the adjustments on offer listed for each.",
};

export default function OpportunitiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Opportunities"
        title="Internships, jobs and mentoring"
        lead="Opportunities from member employers that welcome applications from persons with disabilities. Each one lists the adjustments on offer and every way you can apply."
        photo={PHOTOS.handshake}
      />

      <Section labelledBy="opportunities-heading" tinted className="opportunities">
        <SectionHeading
          id="opportunities-heading"
          eyebrow="Open now"
          title="Current opportunities"
          lead="Sample listings from invented member employers, for the redesign demonstration."
        />
        <div className="mt-12">
          <OpportunityBoard />
        </div>
      </Section>

      <CtaPanel
        id="post-opportunity-heading"
        className="pt-20 lg:pt-[7.5rem]"
        eyebrow="For members"
        title="Post an opportunity"
        body="Members can list internships, jobs, apprenticeships and mentoring here. The secretariat checks each listing for wording that screens people out before it is published."
        action={
          <Button asChild size="pill" variant="highlight">
            <Link href="/contact?topic=membership#enquiry">
              Send us a listing
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </Button>
        }
      />
    </>
  );
}
