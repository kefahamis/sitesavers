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
import { Reveal } from "@/components/motion/reveal";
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
            className="home-process__connector absolute inset-0 hidden h-full w-full text-[var(--decor-blue)] lg:block"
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
                      className="home-process__number grid h-14 w-14 place-items-center rounded-b-[var(--radius)] border-t-[3px] border-[var(--highlight)] bg-[var(--card)] font-display text-2xl font-bold tabular-nums shadow-[var(--shadow-1)]"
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

/**
 * Network leadership: a centred, ruled header and four arched portrait cards.
 * The chair's card leads on the deep indigo field; the others sit on white.
 * Each card shows the office and, as a pill, the portfolio it covers.
 */
export function Team({ showLink = true }: { showLink?: boolean } = {}) {
  const { t } = useLocale();
  const team = t.homepage.team;

  return (
    <section
      aria-labelledby="team-heading"
      className="home-team bg-[var(--background)] px-0 pb-28 pt-24 lg:pb-32 lg:pt-[7.5rem]"
    >
      <Container className="flex flex-col items-center gap-14 lg:gap-[4.5rem]">
        <header className="home-team__header flex max-w-[51rem] flex-col items-center gap-5 text-center">
          <div className="flex items-center gap-4 max-[22rem]:[&>svg]:hidden">
            <LeaderRule />
            <p className="font-title text-[0.8125rem] font-bold uppercase tracking-[0.28em] text-[var(--highlight-text)]">
              {team.eyebrow}
            </p>
            <LeaderRule mirrored />
          </div>
          <h2
            id="team-heading"
            className="text-[clamp(2.25rem,4.4vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[var(--primary)]"
          >
            {team.title}
          </h2>
        </header>

        <Reveal
          as="ul"
          selector="li"
          className="home-team__list grid w-full grid-cols-[repeat(auto-fit,minmax(15.625rem,1fr))] gap-7"
        >
          {LEADERSHIP.map((leader, index) => (
            <LeaderCard key={leader.name} leader={leader} index={index} lead={index === 0} />
          ))}
        </Reveal>

        {showLink ? (
          <p className="home-team__more -mt-4 text-center lg:-mt-8">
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

function LeaderCard({ leader, index, lead }: { leader: (typeof LEADERSHIP)[number]; index: number; lead: boolean }) {
  // The leading card inverts onto the indigo field; the rest sit on white.
  const tone = lead
    ? {
        card: "bg-[var(--brand-deep)] shadow-[var(--shadow-lift)]",
        number: "text-[var(--decor-lavender)]",
        ring: "border-[var(--decor-lavender)]",
        name: "text-[var(--brand-foreground)]",
        role: "text-[var(--indigo-100)]",
        rule: "bg-[var(--indigo-300)]",
        pill: "bg-[var(--highlight)] px-4 py-[0.4375rem] text-[var(--highlight-ink)]",
        diamond: "fill-[var(--highlight-ink)]",
      }
    : {
        card: "border border-[var(--border)] bg-[var(--card)] shadow-[var(--shadow-float)]",
        number: "text-[var(--border-strong)]",
        ring: "border-[var(--highlight)]",
        name: "text-[var(--primary)]",
        role: "text-[var(--brand-text)]",
        rule: "bg-[var(--border)]",
        pill: "border border-[var(--decor-rose)] bg-[var(--card)] px-[0.9375rem] py-1.5 text-[var(--highlight-text)]",
        diamond: "fill-[var(--highlight)]",
      };

  return (
    <li
      className={`home-team__card ${lead ? "home-team__card--lead" : ""} relative flex flex-col items-center rounded-[var(--radius-2xl)] px-7 pb-10 pt-14 text-center ${tone.card}`}
    >
      {/* The list order already numbers the cards; this is a visual echo. */}
      <span
        aria-hidden="true"
        className={`home-team__number absolute left-[1.625rem] top-[1.375rem] font-title text-[0.8125rem] font-semibold tracking-[0.18em] ${tone.number}`}
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="home-team__portrait relative h-[13.5rem] w-44">
        <div
          aria-hidden="true"
          className={`absolute -inset-[9px] rounded-t-full rounded-b-[var(--radius-xl)] border ${tone.ring}`}
        />
        <div className="relative h-full w-full overflow-hidden rounded-t-full rounded-b-[var(--radius-lg)]">
          <Image src={leader.photo.src} alt={leader.photo.alt} fill sizes="176px" className="object-cover" />
        </div>
      </div>

      <h3 className={`mt-9 text-[1.5625rem] font-bold leading-[1.2] tracking-[-0.01em] ${tone.name}`}>{leader.name}</h3>
      <p className={`mt-2.5 text-xs font-bold uppercase tracking-[0.2em] ${tone.role}`}>{leader.role}</p>
      <span aria-hidden="true" className={`mt-[1.375rem] block h-px w-8 ${tone.rule}`} />
      <p
        className={`home-team__portfolio mt-5 flex items-center gap-2 rounded-full text-[0.8125rem] font-bold tracking-[0.06em] ${tone.pill}`}
      >
        <svg aria-hidden="true" viewBox="0 0 8 8" className={`size-2 ${tone.diamond}`}>
          <rect x="1.2" y="1.2" width="5.6" height="5.6" transform="rotate(45 4 4)" />
        </svg>
        <span className="sr-only">Portfolio: </span>
        {leader.portfolio}
      </p>
    </li>
  );
}

/** The thin rule ending in a diamond that brackets the leadership tagline. */
function LeaderRule({ mirrored = false }: { mirrored?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 88 10"
      className={`h-2.5 w-[5.5rem] text-[var(--highlight)] ${mirrored ? "-scale-x-100" : ""}`}
    >
      <line x1="0" y1="5" x2="78" y2="5" className="stroke-current" strokeWidth="1" />
      <rect x="79" y="1" width="6" height="6" transform="rotate(45 82 4)" className="fill-current" />
    </svg>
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
            <Tagline text={t.sections.resourcesEyebrow} colour="text-[var(--highlight-on-brand)]" />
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
                  <span className="rounded-full bg-[var(--highlight)] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[var(--highlight-ink)]">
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
