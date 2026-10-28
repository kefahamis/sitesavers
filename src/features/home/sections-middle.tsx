"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  ChartColumn,
  ChartNoAxesCombined,
  FileSpreadsheet,
  Handshake,
  PenLine,
  Scale,
  Users,
  Video,
  Wrench,
} from "lucide-react";

import { CarouselArrows, CarouselTrack, useCarousel } from "@/components/motion/carousel";
import { TestimonialSlider } from "@/components/ui/testimonial-slider";
import { Container } from "@/components/site/page-shell";
import { useLocale } from "@/components/site/locale-provider";
import { Button } from "@/components/ui/button";
import { RESOURCES, type ResourceType } from "@/data/content";
import { LEADERSHIP, PHOTOS } from "@/data/media";
import { SectionTitle, Tagline } from "@/components/site/section-title";

const STEP_ICONS = [PenLine, Users, Handshake, ChartNoAxesCombined];
const RESOURCE_ICONS: Record<ResourceType, typeof Wrench> = {
  Toolkit: Wrench,
  Report: ChartColumn,
  "Policy or legal": Scale,
  Guide: BookOpen,
  Template: FileSpreadsheet,
  Video: Video,
};
const HEX = "[clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]";

/** How membership works: four steps in a zig-zag joined by a dotted line. */
export function Process() {
  const { t } = useLocale();
  const process = t.homepage.process;

  return (
    <section aria-labelledby="process-heading" className="home-process relative overflow-hidden pb-12 pt-24 lg:pb-[2.5rem] lg:pt-[7.5rem]">
      <Container>
        <SectionTitle id="process-heading" eyebrow={process.eyebrow} title={process.title} align="center" />
        <div className="relative mt-12">
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="home-process__connector absolute inset-0 hidden h-full w-full text-[var(--border-strong)] lg:block"
          >
            <polyline
              points="12.5,76 37.5,24 62.5,76 87.5,24"
              className="fill-none stroke-current"
              strokeWidth="1.5"
              strokeDasharray="2 5"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <ol className="home-process__steps relative grid gap-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {process.steps.map((step, index) => {
              const Icon = STEP_ICONS[index];
              const reversed = index % 2 === 0;
              return (
                <li
                  key={step.title}
                  className={`home-process__step flex flex-col items-center gap-8 text-center ${reversed ? "lg:flex-col-reverse" : ""}`}
                >
                  <span aria-hidden="true" className="home-process__hex relative grid size-48 place-items-center lg:size-[13.8rem]">
                    <span className={`absolute inset-0 bg-[var(--border-strong)]/55 ${HEX}`} />
                    <span className={`absolute inset-[2px] bg-[var(--card)] ${HEX}`} />
                    <Icon className="relative size-16 text-[var(--foreground)]" strokeWidth={1.4} />
                  </span>
                  <div className="flex flex-col items-center">
                    {/* The list is ordered, so the number is a visual echo of it. */}
                    <span
                      aria-hidden="true"
                      className="home-process__number grid h-14 w-14 place-items-center rounded-b-[var(--radius)] border-t-[3px] border-[var(--gold)] bg-[var(--card)] font-display text-2xl font-bold tabular-nums shadow-[var(--shadow-1)]"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-5 text-2xl font-bold">{step.title}</h3>
                    <p className="mt-3 max-w-[28ch] text-[var(--muted-foreground)]">{step.body}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}

/** Member voice: three sample quotes in the testimonial slider. */
export function Voices() {
  const { t } = useLocale();
  const voices = t.homepage.voices;

  return (
    <section
      aria-labelledby="voices-heading"
      className="home-voices relative overflow-hidden bg-[var(--surface)] py-24 lg:py-[7.5rem]"
    >
      <Container>
        <SectionTitle id="voices-heading" eyebrow={voices.eyebrow} title={voices.title} align="center" />
        <div className="home-voices__slider mt-12">
          <TestimonialSlider
            testimonials={voices.items.map((item) => ({ quote: item.quote, name: item.name, role: item.role }))}
            label={voices.title}
            note={t.homepage.voice.sample}
          />
        </div>
      </Container>
    </section>
  );
}

/** Network leadership: portrait cards with a name plate. */
export function Team({ showLink = true }: { showLink?: boolean } = {}) {
  const { t } = useLocale();
  const team = t.homepage.team;

  return (
    <section aria-labelledby="team-heading" className="home-team pb-20 pt-24 lg:pb-[5.625rem] lg:pt-[7.5rem]">
      <Container>
        <SectionTitle id="team-heading" eyebrow={team.eyebrow} title={team.title} align="center" />
        <ul className="home-team__list mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {LEADERSHIP.map((leader) => (
            <li
              key={leader.name}
              className="home-team__card relative overflow-hidden rounded-[var(--radius-xl)] border-t-[3px] border-[var(--gold)] bg-[var(--surface)]"
            >
              <div className="relative aspect-[4/5]">
                <Image
                  src={leader.photo.src}
                  alt={leader.photo.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20rem"
                  className="object-cover object-top"
                />
              </div>
              <div className="home-team__nameplate absolute inset-x-4 bottom-4 rounded-[var(--radius)] bg-[var(--card)] px-5 py-3 text-center shadow-[var(--shadow-2)]">
                <h3 className="text-2xl font-bold leading-tight">{leader.name}</h3>
                <p className="mt-1 text-sm text-[var(--muted-foreground)]">{leader.role}</p>
              </div>
            </li>
          ))}
        </ul>
        {showLink ? (
        <p className="mt-8 text-center">
          <Link
            href="/about"
            className="inline-flex min-h-11 items-center gap-1.5 font-bold text-[var(--primary)] underline underline-offset-4"
          >
            {team.others}
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </p>
        ) : null}
      </Container>
    </section>
  );
}

/** Featured resources: dark photographic band, carousel cards riding over it. */
export function ResourcesCarousel() {
  const { t } = useLocale();
  const carousel = useCarousel();
  const labels = t.homepage.resources;

  return (
    <section aria-labelledby="resources-heading" className="home-resources relative isolate pb-24 pt-24 lg:pb-[7.5rem] lg:pt-[7.5rem]">
      <div aria-hidden="true" className="home-resources__band absolute inset-x-0 top-0 -z-10 h-[27.8rem] overflow-hidden bg-[var(--brand-deep)]">
        <Image src={PHOTOS.emptyHall.src} alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[var(--brand-deep)]/90" />
      </div>
      <Container>
        <div className="home-resources__header flex flex-wrap items-end justify-between gap-6 text-[var(--brand-foreground)]">
          <div>
            <Tagline text={t.sections.resourcesEyebrow} colour="text-[var(--gold)]" />
            <h2
              id="resources-heading"
              className="home-resources__heading mt-4 max-w-[32rem] text-[2.1rem] font-extrabold leading-[1.18] tracking-tight sm:text-5xl sm:leading-[1.2]"
            >
              {t.sections.resourcesTitle}
            </h2>
          </div>
          <CarouselArrows carousel={carousel} label={t.homepage.resourcesCarousel} tone="brand" />
        </div>

        <CarouselTrack carousel={carousel} label={t.homepage.resourcesCarousel} className="mt-12 gap-7 py-2">
          {RESOURCES.slice(0, 6).map((resource) => {
            const Icon = RESOURCE_ICONS[resource.type];
            return (
              <li
                key={resource.id}
                className="home-resources__card flex w-full shrink-0 snap-start flex-col rounded-[var(--radius-2xl)] bg-[var(--card)] p-2.5 shadow-[var(--shadow-2)] ring-1 ring-[var(--border)] md:w-[calc((100%-1.75rem)/2)] lg:w-[calc((100%-3.5rem)/3)]"
              >
                <div className="home-resources__tile flex h-40 items-end justify-between rounded-[var(--radius-lg)] bg-[var(--brand)] sm:h-56 p-5 text-[var(--brand-foreground)]">
                  <span className="rounded-full bg-[var(--gold)] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[var(--gold-ink)]">
                    {resource.type}
                  </span>
                  <Icon aria-hidden="true" className="size-20 opacity-80" strokeWidth={1.3} />
                </div>
                <h3 className="px-5 pt-5 text-[1.375rem] font-bold leading-snug">
                  <Link href="/resources" className="underline-offset-[5px] hover:underline">
                    {resource.title}
                  </Link>
                </h3>
                <p className="flex-1 px-5 pt-2 text-[var(--muted-foreground)]">{resource.summary}</p>
                <div className="home-resources__meta mt-5 rounded-[var(--radius-lg)] bg-[var(--surface)] p-5">
                  <dl className="flex justify-between gap-4 text-sm">
                    <div>
                      <dt className="text-[var(--muted-foreground)]">{labels.forLabel}</dt>
                      <dd className="font-semibold">{resource.audience}</dd>
                    </div>
                    <div className="text-right">
                      <dt className="text-[var(--muted-foreground)]">{labels.fileLabel}</dt>
                      <dd className="font-semibold">
                        {resource.fileFormat}, {resource.fileSize}
                      </dd>
                    </div>
                  </dl>
                  <Button asChild size="pill-sm" className="mt-5">
                    <Link href="/resources">
                      {labels.open}
                      <span className="sr-only">: {resource.title}</span>
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                    </Link>
                  </Button>
                </div>
              </li>
            );
          })}
        </CarouselTrack>
      </Container>
    </section>
  );
}
