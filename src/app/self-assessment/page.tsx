import type { Metadata } from "next";

import { PageHeader, Section } from "@/components/site/page-shell";
import { PHOTOS } from "@/data/media";
import { SelfAssessment } from "@/features/self-assessment/self-assessment";

export const metadata: Metadata = {
  title: "Employer self-assessment",
  description: "A 20-statement disability-inclusion check for employers. Nothing is sent or stored.",
};

export default function SelfAssessmentPage() {
  return (
    <>
      <PageHeader
        eyebrow="Self-assessment"
        title="How inclusive is your workplace?"
        lead="Twenty statements across five areas. Answer honestly; nothing you enter leaves your browser. It takes about 15 minutes, and you can stop and see your results at any point."
        photo={PHOTOS.roundtable}
      />
      <Section tinted className="self-assessment-page">
        <div className="mx-auto max-w-[52rem]">
          <SelfAssessment />
        </div>
      </Section>
    </>
  );
}
