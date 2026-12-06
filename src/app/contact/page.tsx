import type { Metadata } from "next";
import { Suspense } from "react";
import { Accessibility, Clock, Mail, MapPin, MessageCircle, MessageSquareText, Phone, Video } from "lucide-react";

import { CardTitle, ContentCard, IconTile, PageHeader, Section, SectionHeading } from "@/components/site/page-shell";
import { PHOTOS } from "@/data/media";
import { ContactForm } from "@/features/contact/contact-form";
import { CONTACT_TOPICS, type ContactTopic } from "@/features/contact/topics";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write, text, WhatsApp or call the KBDN secretariat, or ask for a video call with a Kenyan Sign Language interpreter.",
};

const RESPONSE_TIMES = [
  { label: "Membership enquiries", body: "A reply within five working days." },
  { label: "Press", body: "Same day where we can, otherwise next working day." },
  { label: "Access requests and documents in another format", body: "A reply within two working days." },
  { label: "Accessibility problems with this site", body: "Acknowledged within two working days, with a date for a fix." },
];

const linkClass = "underline underline-offset-4 hover:text-[var(--primary)]";
const tel = (number: string) => number.replace(/\s/g, "");

type ContactParams = Promise<{ topic?: string; about?: string; reply?: string }>;

/** Pre-fills the form from links elsewhere on the site, inside Suspense so the page stays prerendered. */
async function PrefilledContactForm({ searchParams }: { searchParams: ContactParams }) {
  const { topic, about, reply } = await searchParams;
  const initialTopic = CONTACT_TOPICS.some((t) => t.value === topic) ? (topic as ContactTopic) : "general";
  return <ContactForm initialTopic={initialTopic} initialReply={reply} about={about?.slice(0, 160) ?? ""} />;
}

export default function ContactPage({ searchParams }: { searchParams: ContactParams }) {
  const channels = [
    {
      icon: Mail,
      label: "Email",
      note: "Read every working day",
      value: (
        <a className={linkClass} href={`mailto:${SITE.email}`}>
          {SITE.email}
        </a>
      ),
    },
    {
      icon: MessageSquareText,
      label: "SMS",
      note: "Text us; we reply by text",
      value: (
        <a className={linkClass} href={`sms:${tel(SITE.sms)}`}>
          {SITE.sms}
        </a>
      ),
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      note: "Messages, voice notes or video",
      value: (
        <a className={linkClass} href={`https://wa.me/${SITE.whatsapp}`}>
          Message us on WhatsApp<span className="sr-only"> (opens WhatsApp)</span>
        </a>
      ),
    },
    {
      icon: Phone,
      label: "Phone",
      note: "Weekdays, 8am to 5pm",
      value: (
        <a className={linkClass} href={`tel:${tel(SITE.phone)}`}>
          {SITE.phone}
        </a>
      ),
    },
    {
      icon: Video,
      label: "Video call in KSL",
      note: "With an interpreter, booked for you",
      value: (
        <a className={linkClass} href="/contact?reply=ksl-video#enquiry">
          Ask for a KSL video call
        </a>
      ),
    },
    { icon: MapPin, label: "Office", note: "Step-free entrance", value: <span>{SITE.address}</span> },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Talk to the secretariat"
        lead="Write, text, send a WhatsApp message, call, or ask for a video call with a Kenyan Sign Language interpreter. If you need information in another format, say so and we will send it."
        photo={PHOTOS.cardExchange}
      />

      <Section labelledBy="secretariat-heading" className="contact-channels">
        <SectionHeading
          id="secretariat-heading"
          eyebrow="Get in touch"
          title="Choose the way that works for you"
          lead="Only the phone line needs a voice call. Every other channel works in writing or in sign language."
          align="center"
        />
        <address className="contact-channels__list mt-12 grid gap-7 not-italic md:grid-cols-2 lg:grid-cols-3">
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
                <span className="mt-1 block text-sm text-[var(--muted-foreground)]">{channel.note}</span>
              </span>
            </ContentCard>
          ))}
        </address>
      </Section>

      <Section tinted labelledBy="contact-form-heading" className="contact-enquiry">
        <div id="enquiry" className="scroll-mt-28">
          <SectionHeading
            id="contact-form-heading"
            eyebrow="Send a message"
            title="Enquiry form"
            lead="Use this for anything: a question, an adjustment for an event, a document in another format, a KSL video call or a problem with this website."
          />
          <ContentCard className="contact-enquiry__form mt-12 sm:p-10">
            <Suspense fallback={<ContactForm />}>
              <PrefilledContactForm searchParams={searchParams} />
            </Suspense>
          </ContentCard>
        </div>
      </Section>

      <Section className="contact-details" labelledBy="getting-here-heading">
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
              bay reserved, a KSL interpreter for your visit, or someone to meet you at the door.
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
