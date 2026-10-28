"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { LogoMarquee } from "@/components/motion/logo-marquee";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/site/page-shell";
import { useLocale } from "@/components/site/locale-provider";
import { Button } from "@/components/ui/button";
import { EVENTS, NEWS, RESOURCES } from "@/data/content";
import { MEMBER_LOGOS, PHOTOS } from "@/data/media";
import { Hero } from "@/features/home/hero";

const upcoming = EVENTS.filter((event) => new Date(event.date) >= new Date("2026-10-28")).slice(0, 2);
const featured = RESOURCES.filter((resource) => resource.featured);
const latestNews = NEWS.slice(0, 3);
const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

/** Section label and heading, set on a rule. Used instead of a card header. */
function SectionLead({
  id,
  eyebrow,
  title,
  lead,
  action,
}: {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  action?: { href: string; label: string };
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 border-b border-[var(--border)] pb-6">
      <div className="max-w-[46ch]">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--gold-text)]">
          {eyebrow}
        </p>
        <h2 id={id} className="mt-3 text-3xl font-bold tracking-tight sm:text-[2.5rem]">
          {title}
        </h2>
        {lead ? <p className="mt-3 text-lg text-[var(--muted-foreground)]">{lead}</p> : null}
      </div>
      {action ? (
        <Link
          href={action.href}
          className="inline-flex min-h-11 items-center gap-2 text-base font-medium text-[var(--primary)] underline-offset-[6px] hover:underline"
        >
          {action.label}
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      ) : null}
    </div>
  );
}

export default function HomePage() {
  const { t } = useLocale();

  return (
    <>
      <Hero />

      <div className="border-b border-[var(--border)] py-7">
        <Container className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <h2 className="shrink-0 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted-foreground)] sm:max-w-[13rem]">
            {t.sections.membersRail}
          </h2>
          <div className="min-w-0 flex-1">
            <LogoMarquee logos={MEMBER_LOGOS} />
          </div>
        </Container>
      </div>

      {/* Three ways in, as a numbered index rather than three shadowed boxes. */}
      <Container className="py-16 sm:py-20">
        <h2 id="routes-heading" className="sr-only">
          {t.home}
        </h2>
        <Reveal as="ol" selector="li" className="divide-y divide-[var(--border)] border-b border-[var(--border)]">
          {[
            { href: "/membership", title: t.routes.membershipTitle, body: t.routes.membershipBody, cta: t.routes.membershipCta },
            { href: "/resources", title: t.routes.resourcesTitle, body: t.routes.resourcesBody, cta: t.routes.resourcesCta },
            { href: "/impact", title: t.routes.impactTitle, body: t.routes.impactBody, cta: t.routes.impactCta },
          ].map((card, index) => (
            <li key={card.href} className="group grid gap-x-10 gap-y-3 py-8 sm:grid-cols-[3.5rem_1fr_auto] sm:items-baseline">
              <span
                aria-hidden="true"
                className="font-display text-sm font-semibold tabular-nums text-[var(--gold-text)]"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-2xl font-semibold tracking-tight">
                  <Link href={card.href} className="underline-offset-[6px] hover:underline">
                    {card.title}
                  </Link>
                </h3>
                <p className="mt-2 max-w-[62ch] text-[var(--muted-foreground)]">{card.body}</p>
              </div>
              <Link
                href={card.href}
                className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap text-sm font-medium text-[var(--primary)] underline-offset-4 hover:underline"
              >
                {card.cta}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5"
                />
              </Link>
            </li>
          ))}
        </Reveal>
      </Container>

      {/* Events: photograph bleeding to the left edge, listing on the right. */}
      <section aria-labelledby="events-heading" className="bg-[var(--surface)]">
        <div className="grid lg:grid-cols-[40%_1fr]">
          <div className="relative min-h-[16rem] lg:min-h-full">
            <Image
              src={PHOTOS.stage.src}
              alt={PHOTOS.stage.alt}
              width={PHOTOS.stage.width}
              height={PHOTOS.stage.height}
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>

          <div className="px-4 py-16 sm:px-6 sm:py-20 lg:pl-14 lg:pr-[max(1.5rem,calc((100vw-72rem)/2))]">
            <div className="max-w-[44rem]">
              <SectionLead
                id="events-heading"
                eyebrow={t.sections.eventsEyebrow}
                title={t.sections.eventsTitle}
                lead={t.sections.eventsLead}
                action={{ href: "/events", label: t.sections.eventsAll }}
              />

              <Reveal as="ul" selector="li" className="divide-y divide-[var(--border)]">
                {upcoming.map((event) => (
                  <li key={event.id} className="py-7">
                    <p className="flex flex-wrap items-center gap-x-3 text-sm font-medium uppercase tracking-wide text-[var(--muted-foreground)]">
                      <time dateTime={event.date}>{formatDate(event.date)}</time>
                      <span aria-hidden="true">·</span>
                      {event.format}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold">
                      <Link href="/events" className="underline-offset-[6px] hover:underline">
                        {event.title}
                      </Link>
                    </h3>
                    <p className="mt-2 max-w-[60ch] text-[var(--muted-foreground)]">{event.summary}</p>
                    <p className="mt-3 text-sm text-[var(--muted-foreground)]">
                      <span className="font-medium text-[var(--foreground)]">
                        {t.sections.accessTitle}:
                      </span>{" "}
                      {event.accessibility.join(" · ")}
                    </p>
                  </li>
                ))}
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Resources as a library index: title, what it is, what you get. */}
      <Container className="py-16 sm:py-20">
        <SectionLead
          id="resources-heading"
          eyebrow={t.sections.resourcesEyebrow}
          title={t.sections.resourcesTitle}
          lead={t.sections.resourcesLead}
          action={{ href: "/resources", label: t.sections.resourcesAll }}
        />
        <Reveal as="ul" selector="li" className="divide-y divide-[var(--border)]">
          {featured.map((resource) => (
            <li key={resource.id} className="grid gap-x-10 gap-y-2 py-7 lg:grid-cols-[1fr_16rem] lg:items-baseline">
              <div>
                <h3 className="text-xl font-semibold">
                  <Link href="/resources" className="underline-offset-[6px] hover:underline">
                    {resource.title}
                  </Link>
                </h3>
                <p className="mt-2 max-w-[62ch] text-[var(--muted-foreground)]">{resource.summary}</p>
              </div>
              <dl className="text-sm text-[var(--muted-foreground)]">
                <div className="flex gap-2">
                  <dt className="font-medium text-[var(--foreground)]">Type</dt>
                  <dd>{resource.type}</dd>
                </div>
                <div className="mt-1 flex gap-2">
                  <dt className="font-medium text-[var(--foreground)]">For</dt>
                  <dd>{resource.audience}</dd>
                </div>
                <div className="mt-1 flex gap-2">
                  <dt className="font-medium text-[var(--foreground)]">File</dt>
                  <dd>
                    {resource.fileFormat}, {resource.fileSize}
                  </dd>
                </div>
              </dl>
            </li>
          ))}
        </Reveal>
      </Container>

      {/* Closing statement: flat brand colour, left aligned, one action. */}
      <section aria-labelledby="join-heading" className="bg-[var(--brand-deep)] text-[var(--brand-foreground)]">
        <div className="grid lg:grid-cols-[1fr_38%]">
          <div className="px-4 py-16 sm:px-6 sm:py-20 lg:pl-[max(1.5rem,calc((100vw-72rem)/2))] lg:pr-14">
            <div className="max-w-[40rem]">
              <h2 id="join-heading" className="text-3xl font-bold tracking-tight sm:text-[2.5rem]">
                {t.sections.joinTitle}
              </h2>
              <p className="mt-4 max-w-[54ch] text-lg text-[var(--brand-foreground)]/75">{t.sections.membersLead}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Button asChild size="lg" variant="gold">
                  <Link href="/membership#apply">
                    {t.join}
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="onBrand">
                  <Link href="/membership#members">{t.sections.membersEyebrow}</Link>
                </Button>
              </div>
            </div>
          </div>
          <div className="relative min-h-[14rem] lg:min-h-full">
            <Image
              src={PHOTOS.roundtable.src}
              alt={PHOTOS.roundtable.alt}
              width={PHOTOS.roundtable.width}
              height={PHOTOS.roundtable.height}
              sizes="(max-width: 1024px) 100vw, 38vw"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <Container className="py-16 sm:py-20">
        <SectionLead
          id="news-heading"
          eyebrow={t.sections.newsEyebrow}
          title={t.sections.newsTitle}
          action={{ href: "/news", label: t.sections.newsAll }}
        />
        <Reveal as="ul" selector="li" className="divide-y divide-[var(--border)]">
          {latestNews.map((item) => (
            <li key={item.id} className="py-7">
              <article className="grid gap-x-10 gap-y-2 lg:grid-cols-[9rem_1fr]">
                <p className="text-sm uppercase tracking-wide text-[var(--muted-foreground)]">
                  <time dateTime={item.date}>{formatDate(item.date)}</time>
                  <span className="mt-1 block font-medium text-[var(--gold-text)]">{item.category}</span>
                </p>
                <div>
                  <h3 className="text-xl font-semibold">
                    <Link href="/news" className="underline-offset-[6px] hover:underline">
                      {item.title}
                    </Link>
                  </h3>
                  <p className="mt-2 max-w-[66ch] text-[var(--muted-foreground)]">{item.summary}</p>
                </div>
              </article>
            </li>
          ))}
        </Reveal>
      </Container>
    </>
  );
}
