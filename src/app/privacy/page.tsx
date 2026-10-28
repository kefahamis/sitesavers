import type { Metadata } from "next";

import { PageHeader, Section } from "@/components/site/page-shell";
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
      />

      <Section>
        <div className="prose-measure space-y-6">
          <section aria-labelledby="collect-heading">
            <h2 id="collect-heading" className="text-2xl font-semibold">What we collect</h2>
            <p className="mt-3 text-[var(--muted-foreground)]">
              Only what a form asks for: the contact details on a membership application or an
              event registration, and the message you send us. We do not ask for identity
              numbers, and we never will on this website.
            </p>
          </section>

          <section aria-labelledby="cookies-heading">
            <h2 id="cookies-heading" className="text-2xl font-semibold">Cookies</h2>
            <p className="mt-3 text-[var(--muted-foreground)]">
              This demonstration sets no cookies. The delivered site uses analytics only if KBDN
              chooses it, behind a consent banner that treats declining as the easy option
              rather than the hidden one. Your theme preference is stored in your own browser
              and never leaves it.
            </p>
          </section>

          <section aria-labelledby="rights-heading">
            <h2 id="rights-heading" className="text-2xl font-semibold">Your rights</h2>
            <p className="mt-3 text-[var(--muted-foreground)]">
              You can ask what we hold about you, ask for it to be corrected, or ask for it to
              be deleted. Write to{" "}
              <a className="font-medium underline underline-offset-4" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
              {" "}and we will respond within the statutory period.
            </p>
          </section>
        </div>
      </Section>
    </>
  );
}
