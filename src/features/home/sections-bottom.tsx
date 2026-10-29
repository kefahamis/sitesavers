"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, MapPin, Tag, UserRound } from "lucide-react";

import { CountUp } from "@/components/motion/count-up";
import { LogoMarquee } from "@/components/motion/logo-marquee";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/site/page-shell";
import { useLocale } from "@/components/site/locale-provider";
import { Button } from "@/components/ui/button";
import { EVENTS, NEWS } from "@/data/content";
import { HEADLINE_INDICATORS } from "@/data/indicators";
import { KBDN_LOGO, MEMBER_LOGOS, PHOTOS } from "@/data/media";
import { SectionTitle } from "@/components/site/section-title";

const INDICATOR_KEYS = ["members", "events", "participants", "resources"] as const;
const upcoming = EVENTS.filter((event) => new Date(event.date) >= new Date("2026-10-28")).slice(0, 2);
const latestNews = NEWS.slice(0, 3);
// Event and news cards borrow the network's photographs as texture. They do not
// depict the item they sit beside, so they carry empty alt text.
const EVENT_PHOTOS = [PHOTOS.stage, PHOTOS.podium];
const NEWS_PHOTOS = [PHOTOS.conversation, PHOTOS.listening, PHOTOS.breakfastTable];

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
const dayOf = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "2-digit" });
const monthOf = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { month: "long" });

/** The four headline indicators as a counter row between dividers. */
export function Figures() {
  const { t } = useLocale();
  return (
    <section aria-labelledby="figures-heading" className="home-figures pb-24 lg:pb-[7rem]">
      <Container>
        <h2 id="figures-heading" className="sr-only">
          {t.hero.standing}
        </h2>
        <dl className="home-figures__list grid grid-cols-2 gap-y-8 lg:grid-cols-4">
          {HEADLINE_INDICATORS.map((indicator, index) => (
            <div
              key={indicator.id}
              className={`home-figures__item flex flex-col-reverse gap-1 px-2 sm:px-6 ${index % 2 === 1 ? "border-l border-[var(--border)]" : ""} ${
                index === 2 ? "lg:border-l" : ""
              }`}
            >
              <dt className="font-semibold text-[var(--muted-foreground)]">{t.indicators[INDICATOR_KEYS[index]]}</dt>
              <dd
                className={`font-display text-5xl font-bold tabular-nums leading-[1.2] ${
                  index % 2 === 0 ? "text-[var(--primary)]" : "text-[var(--highlight-text)]"
                }`}
              >
                <CountUp value={indicator.value} />
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 text-center">
          <Link
            href="/impact"
            className="inline-flex min-h-11 items-center gap-1.5 font-bold text-[var(--primary)] underline underline-offset-4"
          >
            {t.hero.howMeasured}
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </p>
      </Container>
    </section>
  );
}

/** Events: heading left, pill action right, two horizontal cards. */
export function Events() {
  const { t } = useLocale();
  const home = t.homepage;

  return (
    <section aria-labelledby="events-heading" className="home-events bg-[var(--surface)] pb-20 pt-24 lg:pb-[5.625rem] lg:pt-[7.5rem]">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle id="events-heading" eyebrow={t.sections.eventsEyebrow} title={t.sections.eventsTitle} />
          <Button asChild variant="highlight" size="pill">
            <Link href="/events">
              {t.sections.eventsAll}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </Button>
        </div>

        <Reveal as="ul" selector="li" className="home-events__list mt-12 grid gap-7 lg:grid-cols-2">
          {upcoming.map((event, index) => (
            <li key={event.id}>
              <article className="home-events__card grid h-full items-center gap-7 rounded-[var(--radius-2xl)] bg-[var(--card)] p-6 sm:grid-cols-[11rem_1fr] sm:p-[1.875rem]">
                <div className="relative h-56 overflow-hidden rounded-[var(--radius-lg)] sm:h-[13.75rem]">
                  <Image
                    src={EVENT_PHOTOS[index % EVENT_PHOTOS.length].src}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, 11rem"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-[1.375rem] font-bold leading-snug">
                    <Link href="/events" className="underline-offset-[5px] hover:underline">
                      {event.title}
                    </Link>
                  </h3>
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
                  <p className="mt-3 text-[var(--muted-foreground)]">{event.summary}</p>
                  <p className="mt-2 text-sm">
                    <span className="font-semibold">{t.sections.accessTitle}:</span>{" "}
                    <span className="text-[var(--muted-foreground)]">{event.accessibility.slice(0, 2).join(" · ")}</span>
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-[var(--border)] pt-6">
                    <Link
                      href="/events"
                      className="inline-flex min-h-11 items-center gap-1.5 font-bold text-[var(--primary)] underline underline-offset-4"
                    >
                      {home.eventDetails}
                      <span className="sr-only">: {event.title}</span>
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                    </Link>
                    <span aria-hidden="true" className="h-10 w-px bg-[var(--border)]" />
                    <span className="home-events__host flex items-center gap-3">
                      <span className="grid size-12 place-items-center overflow-hidden rounded-full bg-white ring-1 ring-[var(--border)]">
                        <Image src={KBDN_LOGO.src} alt="" width={KBDN_LOGO.width} height={KBDN_LOGO.height} className="w-10" />
                      </span>
                      <span className="leading-tight">
                        <span className="block font-semibold">{home.hostName}</span>
                        <span className="text-sm text-[var(--muted-foreground)]">{home.hostRole}</span>
                      </span>
                    </span>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}

/** News: three cards, date box beside the meta line. */
export function News() {
  const { t } = useLocale();
  const home = t.homepage;

  return (
    <section aria-labelledby="news-heading" className="home-news pb-20 pt-24 lg:pb-[5.625rem] lg:pt-[7.5rem]">
      <Container>
        <SectionTitle id="news-heading" eyebrow={t.sections.newsEyebrow} title={t.sections.newsTitle} align="center" />
        <Reveal as="ul" selector="li" className="home-news__list mt-12 grid gap-7 md:grid-cols-3">
          {latestNews.map((item, index) => (
            <li key={item.id}>
              <article className="home-news__card flex h-full flex-col overflow-hidden rounded-[var(--radius-2xl)] bg-[var(--card)] shadow-[var(--shadow-2)] ring-1 ring-[var(--border)]">
                <div className="relative aspect-[16/11] overflow-hidden rounded-[var(--radius-2xl)]">
                  <Image
                    src={NEWS_PHOTOS[index % NEWS_PHOTOS.length].src}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-[1.875rem]">
                  <div className="flex items-center gap-4">
                    <time
                      dateTime={item.date}
                      className="home-news__date flex h-[3.75rem] w-14 shrink-0 flex-col items-center justify-center rounded-[var(--radius-lg)] bg-[var(--primary)] leading-none text-[var(--primary-foreground)]"
                    >
                      <span className="font-display text-2xl font-bold">{dayOf(item.date)}</span>
                      <span className="mt-1 text-sm font-semibold">{monthOf(item.date)}</span>
                    </time>
                    <p className="flex flex-wrap gap-x-4 gap-y-1 text-[var(--muted-foreground)]">
                      <span className="inline-flex items-center gap-1.5">
                        <UserRound aria-hidden="true" className="size-4 text-[var(--highlight-text)]" />
                        {home.by}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Tag aria-hidden="true" className="size-4 text-[var(--highlight-text)]" />
                        {item.category}
                      </span>
                    </p>
                  </div>
                  <h3 className="mt-5 flex-1 text-2xl font-bold leading-snug">
                    <Link href="/news" className="underline-offset-[5px] hover:underline">
                      {item.title}
                    </Link>
                  </h3>
                  <div className="mt-6">
                    <Button asChild size="pill-sm">
                      <Link href="/news">
                        {home.readStory}
                        <span className="sr-only">: {item.title}</span>
                        <ArrowUpRight aria-hidden="true" className="size-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}

/** Members and partners: label on a hairline, then the logo rail. */
export function MembersRail() {
  const { t } = useLocale();
  return (
    <section aria-labelledby="members-rail-heading" className="home-members pb-4">
      <Container>
        <div className="flex items-center gap-4">
          <span aria-hidden="true" className="h-px flex-1 bg-[var(--border)]" />
          <h2 id="members-rail-heading" className="font-title text-base font-bold">
            <span className="text-[var(--highlight-text)]">{HEADLINE_INDICATORS[0].value}</span> {t.sections.membersRail}
          </h2>
          <span aria-hidden="true" className="h-px flex-1 bg-[var(--border)]" />
        </div>
        <div className="home-members__rail mt-10 grayscale transition-[filter] duration-[var(--duration-base)] hover:grayscale-0 focus-within:grayscale-0">
          <LogoMarquee logos={MEMBER_LOGOS} />
        </div>
      </Container>
    </section>
  );
}
