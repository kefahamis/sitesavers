import type { Metadata } from "next";
import Image from "next/image";
import { CalendarDays, CircleCheck, MapPin } from "lucide-react";

import { PageHeader, Section, SectionHeading } from "@/components/site/page-shell";
import { Button } from "@/components/ui/button";
import { EVENTS } from "@/data/content";
import { PHOTOS } from "@/data/media";

export const metadata: Metadata = {
  title: "Events",
  description: "Forums, trainings and clinics run by the network, with access arrangements listed for each one.",
};

const TODAY = new Date("2026-10-28");
// Card photographs are texture from the network's own events. They do not
// depict the event beside them, so they carry empty alt text.
const CARD_PHOTOS = [PHOTOS.stage, PHOTOS.podium, PHOTOS.venue, PHOTOS.listening];
const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

function EventCard({ event, index, past = false }: { event: (typeof EVENTS)[number]; index: number; past?: boolean }) {
  const photo = CARD_PHOTOS[index % CARD_PHOTOS.length];
  return (
    <li>
      <article className="event-card grid h-full gap-7 rounded-[var(--radius-2xl)] bg-[var(--card)] p-6 shadow-[var(--shadow-2)] sm:p-[1.875rem] md:grid-cols-[15rem_1fr]">
        <div className="event-card__photo relative h-56 overflow-hidden rounded-[var(--radius-lg)] md:h-full md:min-h-[15rem]">
          <Image src={photo.src} alt="" fill sizes="(max-width: 768px) 100vw, 15rem" className={`object-cover ${past ? "grayscale" : ""}`} />
        </div>
        <div className="event-card__body flex flex-col">
          <h3 className="text-[1.6rem] font-bold leading-snug">{event.title}</h3>
          <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[var(--muted-foreground)]">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays aria-hidden="true" className="size-4 text-[var(--highlight-text)]" />
              <time dateTime={event.date}>{formatDate(event.date)}</time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin aria-hidden="true" className="size-4 text-[var(--highlight-text)]" />
              {event.venue} · {event.format}
            </span>
          </p>
          <p className="mt-4 text-[var(--muted-foreground)]">{event.summary}</p>

          <div className="event-card__access mt-6 border-t border-[var(--border)] pt-5">
            <h4 className="font-semibold">Access arrangements</h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {event.accessibility.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface)] px-3.5 py-1.5 text-sm font-medium"
                >
                  <CircleCheck aria-hidden="true" className="size-4 text-[var(--highlight-text)]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {!past ? (
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Button size="pill-sm" variant={event.registrationOpen ? "highlight" : "outline"} disabled={!event.registrationOpen} className="rounded-full">
                {event.registrationOpen ? "Register for this event" : "Registration opens soon"}
              </Button>
              {!event.registrationOpen ? (
                <p className="text-sm text-[var(--muted-foreground)]">
                  Dates are confirmed; registration opens six weeks before.
                </p>
              ) : null}
            </div>
          ) : null}
        </div>
      </article>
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
        photo={PHOTOS.stage}
      />

      <Section labelledBy="upcoming-heading" tinted className="events-upcoming">
        <SectionHeading id="upcoming-heading" eyebrow="What is on" title="Upcoming events" />
        <ul className="events-upcoming__list mt-12 grid gap-7">
          {upcoming.map((event, index) => (
            <EventCard key={event.id} event={event} index={index} />
          ))}
        </ul>
      </Section>

      <Section labelledBy="past-heading" className="events-past">
        <SectionHeading
          id="past-heading"
          eyebrow="Archive"
          title="Past events"
          lead="Recordings and transcripts are published in the resource library."
        />
        <ul className="events-past__list mt-12 grid gap-7">
          {past.map((event, index) => (
            <EventCard key={event.id} event={event} index={index + upcoming.length} past />
          ))}
        </ul>
      </Section>
    </>
  );
}
