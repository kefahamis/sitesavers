import type { Metadata } from "next";

import { PageHeader, Section } from "@/components/site/page-shell";
import { PHOTOS } from "@/data/media";
import { ResourceLibrary } from "@/features/resources/resource-library";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Toolkits, guides, templates and policy documents for employers putting disability inclusion into practice.",
};

export default function ResourcesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Resource library"
        title="Practical tools, free to use and adapt"
        lead="Everything here was written for a working employer rather than for a conference. Filter by what you need, and every file tells you its format and size before you commit to a download."
        photo={PHOTOS.laptopTalk}
      />
      <Section tinted className="resources-page">
        <ResourceLibrary />
      </Section>
    </>
  );
}
