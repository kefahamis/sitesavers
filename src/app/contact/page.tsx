import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";

import { PageHeader, Section } from "@/components/site/page-shell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "How to reach the KBDN secretariat.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Talk to the secretariat"
        lead="Email is read every working day. If you need this information in another format, say so and we will send it."
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold">Secretariat</h2>
            <address className="mt-6 space-y-4 not-italic">
              <p className="flex items-start gap-3">
                <Mail aria-hidden="true" className="mt-1 size-5 shrink-0 text-[var(--muted-foreground)]" />
                <span>
                  <span className="block text-sm text-[var(--muted-foreground)]">Email</span>
                  <a className="font-medium underline underline-offset-4" href={`mailto:${SITE.email}`}>
                    {SITE.email}
                  </a>
                </span>
              </p>
              <p className="flex items-start gap-3">
                <Phone aria-hidden="true" className="mt-1 size-5 shrink-0 text-[var(--muted-foreground)]" />
                <span>
                  <span className="block text-sm text-[var(--muted-foreground)]">Phone</span>
                  <a className="font-medium underline underline-offset-4" href={`tel:${SITE.phone.replace(/\s/g, "")}`}>
                    {SITE.phone}
                  </a>
                </span>
              </p>
              <p className="flex items-start gap-3">
                <MapPin aria-hidden="true" className="mt-1 size-5 shrink-0 text-[var(--muted-foreground)]" />
                <span>
                  <span className="block text-sm text-[var(--muted-foreground)]">Office</span>
                  <span className="font-medium">{SITE.address}</span>
                </span>
              </p>
            </address>

            <h2 className="mt-10 text-2xl font-semibold">Getting here</h2>
            <p className="prose-measure mt-3 text-[var(--muted-foreground)]">
              The entrance is step-free from the car park, with a lift to all floors and an
              accessible washroom on the ground floor. Tell us in advance if you need a parking
              bay reserved.
            </p>
          </div>

          <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6">
            <h2 className="text-xl font-semibold">What to expect</h2>
            <dl className="mt-5 space-y-4">
              <div>
                <dt className="font-medium">Membership enquiries</dt>
                <dd className="text-[var(--muted-foreground)]">A reply within five working days.</dd>
              </div>
              <div>
                <dt className="font-medium">Press</dt>
                <dd className="text-[var(--muted-foreground)]">Same day where we can, otherwise next working day.</dd>
              </div>
              <div>
                <dt className="font-medium">Accessibility problems with this site</dt>
                <dd className="text-[var(--muted-foreground)]">
                  Acknowledged within two working days, with a date for a fix.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </Section>
    </>
  );
}
