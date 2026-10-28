import type { Metadata } from "next";

import { Longform } from "@/components/site/longform";
import { PageHeader } from "@/components/site/page-shell";
import { PHOTOS } from "@/data/media";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy and cookies",
  description: "What this site collects, why, and how long it is kept.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Privacy"
        title="Privacy and cookies"
        lead="Written to be read. What we collect, why we collect it, and how long we keep it, under the Kenya Data Protection Act, 2019."
        photo={PHOTOS.venue}
      />

      <Longform
        parts={[
          {
            id: "collect-heading",
            title: "What we collect",
            content: (
              <p>
                Only what a form asks for: the contact details on a membership application or an
                event registration, and the message you send us. We do not ask for identity
                numbers, and we never will on this website.
              </p>
            ),
          },
          {
            id: "cookies-heading",
            title: "Cookies",
            content: (
              <p>
                This demonstration sets no cookies. The delivered site uses analytics only if KBDN
                chooses it, behind a consent banner that treats declining as the easy option rather
                than the hidden one. Your theme preference is stored in your own browser and never
                leaves it.
              </p>
            ),
          },
          {
            id: "rights-heading",
            title: "Your rights",
            content: (
              <p>
                You can ask what we hold about you, ask for it to be corrected, or ask for it to be
                deleted. Write to{" "}
                <a className="font-semibold text-[var(--primary)] underline underline-offset-4" href={`mailto:${SITE.email}`}>
                  {SITE.email}
                </a>{" "}
                and we will respond within the statutory period.
              </p>
            ),
          },
        ]}
      />
    </>
  );
}
