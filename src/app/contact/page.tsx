import type { Metadata } from "next";
import { Accessibility, Clock, Mail, MapPin, Phone } from "lucide-react";

import { CardTitle, ContentCard, IconTile, PageHeader, Section, SectionHeading } from "@/components/site/page-shell";
import { PHOTOS } from "@/data/media";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "How to reach the KBDN secretariat.",
};

const RESPONSE_TIMES = [
  { label: "Membership enquiries", body: "A reply within five working days." },
  { label: "Press", body: "Same day where we can, otherwise next working day." },
  { label: "Accessibility problems with this site", body: "Acknowledged within two working days, with a date for a fix." },
];

export default function ContactPage() {
  const channels = [
    {
      icon: Mail,
      label: "Email",
      value: (
        <a className="underline underline-offset-4 hover:text-[var(--primary)]" href={`mailto:${SITE.email}`}>
          {SITE.email}
        </a>
      ),
    },
    {
      icon: Phone,
      label: "Phone",
      value: (
        <a className="underline underline-offset-4 hover:text-[var(--primary)]" href={`tel:${SITE.phone.replace(/\s/g, "")}`}>
          {SITE.phone}
        </a>
      ),
    },
    { icon: MapPin, label: "Office", value: <span>{SITE.address}</span> },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Talk to the secretariat"
        lead="Email is read every working day. If you need this information in another format, say so and we will send it."
        photo={PHOTOS.cardExchange}
      />

      <Section labelledBy="secretariat-heading" className="contact-channels">
        <SectionHeading id="secretariat-heading" eyebrow="Get in touch" title="Reach the secretariat" align="center" />
        <address className="contact-channels__list mt-12 grid gap-7 not-italic md:grid-cols-3">
          {channels.map((channel) => (
            <ContentCard key={channel.label} className="contact-channels__card flex min-w-0 items-center gap-5">
              <IconTile tone="highlight">
                <channel.icon className="size-8" strokeWidth={1.6} />
              </IconTile>
              <span className="min-w-0">
                <span className="block text-sm font-semibold uppercase tracking-wide text-[var(--muted-foreground)]">
                  {channel.label}
                </span>
                <span className="mt-1 block font-display text-xl font-bold [overflow-wrap:anywhere]">{channel.value}</span>
              </span>
            </ContentCard>
          ))}
        </address>
      </Section>

      <Section tinted className="contact-details" labelledBy="getting-here-heading">
        <div className="grid gap-7 lg:grid-cols-2">
          <ContentCard className="contact-details__access">
            <IconTile>
              <Accessibility className="size-9" strokeWidth={1.5} />
            </IconTile>
            <div className="mt-6">
              <CardTitle as="h2" id="getting-here-heading">
                Getting here
              </CardTitle>
            </div>
            <p className="mt-4 text-lg text-[var(--muted-foreground)]">
              The entrance is step-free from the car park, with a lift to all floors and an
              accessible washroom on the ground floor. Tell us in advance if you need a parking
              bay reserved.
            </p>
          </ContentCard>

          <div className="contact-details__times relative isolate overflow-hidden rounded-[var(--radius-2xl)] bg-[var(--brand-deep)] p-7 text-[var(--brand-foreground)] sm:p-10">
            <div aria-hidden="true" className="absolute -right-16 -top-16 -z-10 size-48 rounded-full bg-[var(--brand)]" />
            <h2 className="flex items-center gap-3 text-2xl font-bold">
              <Clock aria-hidden="true" className="size-6 text-[var(--highlight-on-brand)]" />
              What to expect
            </h2>
            <dl className="mt-6 space-y-5">
              {RESPONSE_TIMES.map((item) => (
                <div key={item.label} className="border-l-[3px] border-[var(--highlight)] pl-4">
                  <dt className="font-semibold">{item.label}</dt>
                  <dd className="text-[var(--brand-foreground)]/85">{item.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>
    </>
  );
}
