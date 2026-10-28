import type { Metadata } from "next";
import { CalendarDays, MapPin } from "lucide-react";

import { PageHeader, Section, SectionHeading } from "@/components/site/page-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EVENTS } from "@/data/content";

export const metadata: Metadata = {
  title: "Events",
  description: "Forums, trainings and clinics run by the network, with access arrangements listed for each one.",
};

const TODAY = new Date("2026-10-28");
const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

function EventCard({ event, past = false }: { event: (typeof EVENTS)[number]; past?: boolean }) {
  return (
    <li className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] p-6 shadow-[var(--shadow-1)]">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[var(--muted-foreground)]">
        <p className="flex items-center gap-2">
          <CalendarDays aria-hidden="true" className="size-4" />
          <time dateTime={event.date}>{formatDate(event.date)}</time>
        </p>
        <p className="flex items-center gap-2">
          <MapPin aria-hidden="true" className="size-4" />
          {event.venue} · {event.format}
        </p>
      </div>

      <h3 className="mt-3 text-xl font-semibold">{event.title}</h3>
      <p className="mt-3 max-w-[70ch] text-[var(--muted-foreground)]">{event.summary}</p>

      <h4 className="mt-5 text-sm font-semibold">Access arrangements</h4>
      <ul className="mt-2 flex flex-wrap gap-2">
        {event.accessibility.map((item) => (
          <li key={item}>
            <Badge variant="secondary">{item}</Badge>
          </li>
        ))}
      </ul>

      {!past ? (
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button disabled={!event.registrationOpen}>
            {event.registrationOpen ? "Register for this event" : "Registration opens soon"}
          </Button>
          {!event.registrationOpen ? (
            <p className="text-sm text-[var(--muted-foreground)]">
              Dates are confirmed; registration opens six weeks before.
            </p>
          ) : null}
        </div>
      ) : null}
    </li>
  );
}

export default function EventsPage() {
  const upcoming = EVENTS.filter((event) => new Date(event.date) >= TODAY);
  const past = EVENTS.filter((event) => new Date(event.date) < TODAY);

  return (
    <>
      <PageHeader
        eyebrow="Events and training"
        title="Come and compare notes"
        lead="Access arrangements are listed on every event before you are asked to register, and a request for something not listed is always welcome."
      />

      <Section labelledBy="upcoming-heading">
        <SectionHeading id="upcoming-heading" title="Upcoming" />
        <ul className="mt-10 grid gap-5">
          {upcoming.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </ul>
      </Section>

      <Section labelledBy="past-heading" tinted>
        <SectionHeading
          id="past-heading"
          title="Past events"
          lead="Recordings and transcripts are published in the resource library."
        />
        <ul className="mt-10 grid gap-5">
          {past.map((event) => (
            <EventCard key={event.id} event={event} past />
          ))}
        </ul>
      </Section>
    </>
  );
}
