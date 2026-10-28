"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Building2, ChartColumn, Landmark, Phone, Route, ScanSearch, UserCheck } from "lucide-react";

import { CarouselDots, CarouselTrack, useCarousel } from "@/components/motion/carousel";
import { CountUp } from "@/components/motion/count-up";
import { Container } from "@/components/site/page-shell";
import { useLocale } from "@/components/site/locale-provider";
import { Button } from "@/components/ui/button";
import { COMMITMENTS_VS_OUTCOMES, HEADLINE_INDICATORS } from "@/data/indicators";
import { MEMBER_LOGOS, PHOTOS, type Photo } from "@/data/media";
import { SITE } from "@/lib/site";
import { SectionTitle } from "@/components/site/section-title";

const PROGRAMME_ICONS = [UserCheck, ScanSearch, Route, Landmark];
const latestPledge = COMMITMENTS_VS_OUTCOMES[COMMITMENTS_VS_OUTCOMES.length - 1];
const pledgeShare = Math.round((latestPledge.outcomesReported / latestPledge.commitments) * 100);

/** Two photographic route cards with the member figure between them. */
export function FeatureCards() {
  const { t } = useLocale();
  const members = HEADLINE_INDICATORS[0];

  return (
    <section aria-labelledby="routes-heading" className="home-routes bg-dots pb-20 pt-24 lg:pb-[5.625rem] lg:pt-[7.5rem]">
      <Container>
        <h2 id="routes-heading" className="sr-only">
          {t.hero.standing}
        </h2>
        <ul className="home-routes__list grid gap-7 lg:grid-cols-[1fr_0.62fr_1fr]">
          <RouteCard
            photo={PHOTOS.handshake}
            title={t.routes.membershipTitle}
            body={t.routes.membershipBody}
            href="/membership"
            cta={t.routes.membershipCta}
            light={false}
          />

          <li className="home-routes__figure rounded-[var(--radius-2xl)] bg-[var(--brand-deep)] p-5 text-[var(--brand-foreground)]">
            <div className="flex h-full flex-col justify-between rounded-[var(--radius-2xl)] border border-[var(--brand-foreground)]/35 px-5 pb-8 pt-9">
              <div aria-hidden="true" className="flex items-center -space-x-3">
                {MEMBER_LOGOS.slice(0, 4).map((logo) => (
                  <span
                    key={logo.name}
                    className="grid size-12 place-items-center overflow-hidden rounded-full border-2 border-[var(--brand-deep)] bg-white"
                  >
                    <Image src={logo.src} alt="" width={48} height={48} className="size-10 object-contain" />
                  </span>
                ))}
                <span className="grid size-12 place-items-center rounded-full border-2 border-[var(--brand-deep)] bg-[var(--gold)] text-xl font-bold text-[var(--gold-ink)]">
                  +
                </span>
              </div>
              <div className="mt-5">
                <p className="font-display text-5xl font-extrabold tabular-nums leading-none">
                  <CountUp value={members.value} />
                </p>
                <p className="mt-2 text-lg font-semibold">{t.indicators.members}</p>
                <Link
                  href="/membership#members"
                  className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[var(--gold)] underline underline-offset-4"
                >
                  {t.homepage.membersLink}
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </div>
          </li>

          <RouteCard
            photo={PHOTOS.cardExchange}
            title={t.routes.resourcesTitle}
            body={t.routes.resourcesBody}
            href="/resources"
            cta={t.routes.resourcesCta}
            light
          />
        </ul>
      </Container>
    </section>
  );
}

function RouteCard({
  photo,
  title,
  body,
  href,
  cta,
  light,
}: {
  photo: Photo;
  title: string;
  body: string;
  href: string;
  cta: string;
  light: boolean;
}) {
  return (
    <li className="home-routes__card relative isolate flex min-h-[18rem] flex-col justify-center overflow-hidden rounded-[var(--radius-2xl)] bg-[var(--brand-deep)] px-10 pb-10 pt-8 text-[var(--brand-foreground)]">
      {/* Texture behind the text, not content: the photograph is decorative. */}
      <Image src={photo.src} alt="" fill sizes="(max-width: 1024px) 100vw, 36vw" className="-z-20 object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[var(--brand-deep)]/85" />
      <h3 className="text-3xl font-bold tracking-tight sm:text-[2.25rem] sm:leading-[1.25]">{title}</h3>
      <p className="mt-2 max-w-[46ch] text-[var(--brand-foreground)]/90">{body}</p>
      <div className="mt-6">
        <Button
          asChild
          size="pill-sm"
          variant={light ? "default" : "gold"}
          className={light ? "bg-[var(--brand-foreground)] text-[var(--brand-deep)] hover:bg-[var(--gold)] hover:text-[var(--gold-ink)]" : ""}
        >
          <Link href={href}>
            {cta}
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </Button>
      </div>
    </li>
  );
}

/** About: four-part collage with the figure badge, and the case for the network. */
export function About() {
  const { t } = useLocale();
  const about = t.homepage.about;
  const events = HEADLINE_INDICATORS[1];

  return (
    <section aria-labelledby="about-heading" className="home-about relative overflow-hidden py-24 lg:py-[7.5rem]">
      <HeartDoodle className="absolute -left-6 top-10 hidden w-28 -rotate-12 text-[var(--gold)] xl:block" />
      <Container className="grid items-center gap-14 lg:grid-cols-[minmax(0,31rem)_1fr] lg:gap-16">
        <div className="home-about__collage relative grid grid-cols-2 gap-5 sm:gap-7">
          <span
            aria-hidden="true"
            className="absolute -left-10 top-1/3 -z-10 size-56 rounded-full bg-[repeating-linear-gradient(135deg,var(--border)_0_2px,transparent_2px_12px)]"
          />
          <div className="space-y-5 sm:space-y-7">
            <CollagePhoto photo={PHOTOS.roundtable} className="ml-[18%] aspect-[6/5]" />
            <CollagePhoto photo={PHOTOS.stage} className="aspect-[4/5]" />
          </div>
          <div className="space-y-5 pt-10 sm:space-y-7">
            <CollagePhoto photo={PHOTOS.speakers} className="aspect-[4/5]" />
            <div className="home-about__badge rounded-[var(--radius-2xl)] bg-[var(--brand-deep)] p-2.5 text-[var(--brand-foreground)]">
              <div className="rounded-[var(--radius-2xl)] border border-[var(--gold)]/70 px-5 pb-4 pt-2">
                <p className="font-display text-6xl font-extrabold tabular-nums leading-[1.15] sm:text-[4.6rem]">
                  <CountUp value={events.value} />
                </p>
                <p className="text-lg font-semibold leading-snug">{t.indicators.events}</p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <SectionTitle id="about-heading" eyebrow={about.eyebrow} title={about.title} />
          <p className="mt-5">{about.body}</p>

          <ul className="home-about__points mt-6 grid gap-6 border-b border-[var(--border)] pb-8 sm:grid-cols-2 sm:gap-0">
            {[
              { icon: Building2, title: about.pointOneTitle, body: about.pointOneBody },
              { icon: ChartColumn, title: about.pointTwoTitle, body: about.pointTwoBody },
            ].map((point, index) => (
              <li
                key={point.title}
                className={`flex gap-4 ${index === 1 ? "sm:border-l sm:border-[var(--border)] sm:pl-5" : "sm:pr-5"}`}
              >
                <span
                  aria-hidden="true"
                  className="grid size-16 shrink-0 place-items-center rounded-full bg-[var(--gold)] text-[var(--gold-ink)] ring-2 ring-[var(--gold)]/40 ring-offset-4 ring-offset-[var(--background)]"
                >
                  <point.icon className="size-7" />
                </span>
                <div>
                  <h3 className="text-xl font-bold leading-snug">{point.title}</h3>
                  <p className="mt-1 text-[var(--muted-foreground)]">{point.body}</p>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-7 font-medium">{about.quote}</p>

          <div className="home-about__actions mt-8 flex flex-wrap items-center gap-x-7 gap-y-5">
            <Button asChild size="pill" variant="gold">
              <Link href="/about">
                {about.cta}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </Button>
            <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="home-about__call group flex items-center gap-4">
              <span
                aria-hidden="true"
                className="grid size-14 place-items-center rounded-[var(--radius-xl)] bg-[var(--primary)] text-[var(--primary-foreground)]"
              >
                <Phone className="size-6" />
              </span>
              <span className="leading-tight">
                <span className="block text-sm text-[var(--muted-foreground)]">{about.call}</span>
                <span className="font-display text-xl font-bold group-hover:underline group-hover:underline-offset-4">
                  {SITE.phone}
                </span>
              </span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

function CollagePhoto({ photo, className }: { photo: Photo; className: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[var(--radius-2xl)] ${className}`}>
      <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 1024px) 50vw, 18rem" className="object-cover" />
    </div>
  );
}

/** What we do: programme cards in a carousel, three to a view. */
export function Programmes() {
  const { t } = useLocale();
  const programmes = t.homepage.programmes;
  const carousel = useCarousel();

  return (
    <section
      aria-labelledby="programmes-heading"
      className="home-programmes relative overflow-hidden bg-[var(--surface)] py-24 lg:py-[7.5rem]"
    >
      <HeartDoodle className="absolute bottom-24 right-8 hidden w-32 rotate-6 text-[var(--gold)] xl:block" />
      <Container>
        <SectionTitle id="programmes-heading" eyebrow={programmes.eyebrow} title={programmes.title} align="center" />
        <CarouselTrack carousel={carousel} label={t.homepage.programmesCarousel} className="mt-12 gap-7 pb-2">
          {programmes.items.map((item, index) => {
            const Icon = PROGRAMME_ICONS[index];
            return (
              <li
                key={item.title}
                className="home-programmes__card flex w-full shrink-0 snap-start flex-col rounded-[var(--radius-2xl)] bg-[var(--card)] px-7 pb-6 pt-7 md:w-[calc((100%-1.75rem)/2)] lg:w-[calc((100%-3.5rem)/3)]"
              >
                <div className="flex items-center gap-5">
                  <span
                    aria-hidden="true"
                    className="grid size-20 shrink-0 place-items-center rounded-[var(--radius-xl)] bg-[var(--surface)] text-[var(--primary)]"
                  >
                    <Icon className="size-9" />
                  </span>
                  <h3 className="text-2xl font-bold leading-snug">
                    {item.title}
                    <span aria-hidden="true" className="mt-1.5 block h-[3px] w-20 bg-[var(--foreground)]" />
                  </h3>
                </div>
                <p className="mt-5 flex-1 text-[var(--muted-foreground)]">{item.body}</p>
                <Link
                  href="/our-work"
                  className="mt-4 inline-flex min-h-11 items-center gap-1.5 self-start font-bold text-[var(--primary)] underline underline-offset-4"
                >
                  {item.cta}
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </Link>
              </li>
            );
          })}
        </CarouselTrack>
        <CarouselDots carousel={carousel} label={t.homepage.group} className="mt-12" />
      </Container>
    </section>
  );
}

/** Pledge to practice: two overlapping circles, photograph and brand panel. */
export function Pledge() {
  const { t } = useLocale();
  const pledge = t.homepage.pledge;

  return (
    <section aria-labelledby="pledge-heading" className="home-pledge relative isolate overflow-hidden lg:min-h-[52rem]">
      {/* Photograph circle. On small screens it is a plain band above the panel. */}
      <div className="home-pledge__photo relative h-72 overflow-hidden lg:absolute lg:-left-[12%] lg:top-1/2 lg:h-auto lg:w-[62%] lg:-translate-y-1/2 lg:rounded-full lg:aspect-square">
        <Image
          src={PHOTOS.audience.src}
          alt={PHOTOS.audience.alt}
          fill
          sizes="(max-width: 1024px) 100vw, 62vw"
          className="object-cover grayscale"
        />
        <p
          aria-hidden="true"
          className="text-outline absolute inset-x-0 top-1/2 hidden -translate-y-1/2 text-center font-display text-[9rem] font-black leading-none opacity-50 lg:block"
        >
          KBDN
        </p>
      </div>
      <div
        aria-hidden="true"
        className="home-pledge__circle absolute -right-[34%] top-1/2 -z-10 hidden aspect-square w-[92%] -translate-y-1/2 rounded-full bg-[var(--brand-deep)] lg:block"
      />

      <div className="home-pledge__panel bg-[var(--brand-deep)] text-[var(--brand-foreground)] lg:bg-transparent">
        <Container className="grid py-20 lg:grid-cols-2 lg:py-[7.5rem]">
          <div className="lg:col-start-2 lg:pl-14">
            <SectionTitle id="pledge-heading" eyebrow={pledge.eyebrow} title={pledge.title} tone="brand" />
            <p className="mt-5 max-w-[34rem] text-[var(--brand-foreground)]/90">{pledge.body}</p>

            <div className="home-pledge__card mt-9 grid gap-6 rounded-[var(--radius-2xl)] bg-[var(--card)] p-6 text-[var(--card-foreground)] sm:grid-cols-[11rem_1fr] sm:p-[1.875rem]">
              <div className="relative hidden overflow-hidden rounded-[var(--radius-lg)] sm:block">
                <Image src={PHOTOS.breakfastTable.src} alt="" fill sizes="11rem" className="object-cover" />
              </div>
              <div>
                <h3 className="text-[1.375rem] font-bold leading-snug">{pledge.cardTitle}</h3>
                <p className="mt-2 text-[var(--muted-foreground)]">{pledge.cardBody}</p>

                {/* The bar is a picture of the sentence under it, so it is hidden
                    from assistive technology and the sentence carries the figure. */}
                <div aria-hidden="true" className="home-pledge__progress relative mt-9">
                  <span
                    className="absolute -top-7 -translate-x-1/2 rounded-full bg-[var(--primary)] px-2 py-0.5 text-sm font-semibold text-[var(--primary-foreground)]"
                    style={{ left: `${pledgeShare}%` }}
                  >
                    {pledgeShare}%
                  </span>
                  <div className="h-1.5 overflow-hidden rounded-full bg-[var(--surface-sunken)]">
                    <div className="h-full rounded-full bg-[var(--gold)]" style={{ width: `${pledgeShare}%` }} />
                  </div>
                </div>
                <p className="mt-2.5 flex flex-wrap justify-between gap-x-4 text-sm font-semibold">
                  <span>
                    {latestPledge.outcomesReported} {pledge.reported}
                  </span>
                  <span className="text-[var(--gold-text)]">
                    {t.homepage.goal}: {latestPledge.commitments} {pledge.made} ({pledgeShare}%)
                  </span>
                </p>

                <div className="mt-5">
                  <Button asChild size="pill-sm" variant="gold">
                    <Link href="/impact">
                      {t.routes.impactCta}
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}

export function HeartDoodle({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 200 200" className={className}>
      <path
        d="M100 176C40 132 14 98 18 64C22 34 50 18 76 26C90 30 98 42 100 54C104 40 116 28 132 24C162 18 186 40 182 74C178 108 150 140 100 176Z"
        className="fill-none stroke-current"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="430 26 40 14"
      />
    </svg>
  );
}
