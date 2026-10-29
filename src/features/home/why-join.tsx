"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpenCheck, ChartColumn, CircleCheck, Megaphone, Users } from "lucide-react";
import { Tabs as TabsPrimitive } from "radix-ui";

import { Container } from "@/components/site/page-shell";
import { useLocale } from "@/components/site/locale-provider";
import { Button } from "@/components/ui/button";
import { PHOTOS, type Photo } from "@/data/media";
import { SectionTitle } from "@/components/site/section-title";

const PANELS: { href: string; icon: typeof Users; photo: Photo }[] = [
  { href: "/events", icon: Users, photo: PHOTOS.groupSelfie },
  { href: "/resources", icon: BookOpenCheck, photo: PHOTOS.laptopTalk },
  { href: "/impact", icon: ChartColumn, photo: PHOTOS.mingle },
  { href: "/our-work", icon: Megaphone, photo: PHOTOS.microphone },
];

/**
 * Reasons to join as tabs: a real tablist with arrow-key movement, so the four
 * reasons are one stop for a keyboard user rather than four.
 */
export function WhyJoin() {
  const { t } = useLocale();
  const items = t.homepage.why.items;

  return (
    <section aria-labelledby="why-heading" className="home-why pb-20 pt-24 lg:pb-[6.8rem] lg:pt-[7.5rem]">
      <Container>
        <SectionTitle id="why-heading" eyebrow={t.homepage.why.eyebrow} title={t.homepage.why.title} align="center" />

        <TabsPrimitive.Root
          defaultValue="0"
          orientation="vertical"
          className="home-why__tabs mt-12 grid gap-7 lg:grid-cols-[19rem_1fr] lg:items-start lg:gap-12"
        >
          <TabsPrimitive.List aria-label={t.homepage.why.eyebrow} className="home-why__tablist grid gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-1">
            {items.map((item, index) => {
              const Icon = PANELS[index].icon;
              return (
                <TabsPrimitive.Trigger
                  key={item.tab}
                  value={String(index)}
                  className="home-why__tab group relative flex items-center gap-4 rounded-[var(--radius-2xl)] bg-[var(--card)] p-4 text-left sm:p-[1.5625rem] font-display text-xl font-bold shadow-[var(--shadow-2)] transition-colors duration-[var(--duration-fast)] hover:bg-[var(--surface)] data-[state=active]:bg-[var(--highlight)] data-[state=active]:text-[var(--highlight-ink)] sm:text-2xl"
                >
                  <Icon
                    aria-hidden="true"
                    className="size-10 shrink-0 text-[var(--primary)] group-data-[state=active]:text-[var(--highlight-ink)]"
                    strokeWidth={1.4}
                  />
                  {item.tab}
                  {/* The curved lead from the active tab into the panel. */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 48 60"
                    className="home-why__lead absolute -right-12 top-1/2 hidden h-[3.75rem] w-12 text-[var(--highlight)] group-data-[state=active]:lg:block"
                  >
                    <path d="M0 4C22 4 22 54 44 54" className="fill-none stroke-current" strokeWidth="2" />
                    <circle cx="42" cy="54" r="5" className="fill-current" />
                  </svg>
                </TabsPrimitive.Trigger>
              );
            })}
          </TabsPrimitive.List>

          {items.map((item, index) => {
            const panel = PANELS[index];
            const Icon = panel.icon;
            return (
              <TabsPrimitive.Content
                key={item.tab}
                value={String(index)}
                className="home-why__panel grid gap-9 rounded-[var(--radius-2xl)] bg-[var(--brand-deep)] p-6 text-[var(--brand-foreground)] sm:p-10 md:grid-cols-[1fr_1fr] md:items-center"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-xl)] md:aspect-[5/6]">
                  <Image
                    src={panel.photo.src}
                    alt={panel.photo.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 26rem"
                    className="object-cover"
                  />
                </div>
                <div>
                  <span
                    aria-hidden="true"
                    className="grid size-20 place-items-center rounded-[var(--radius-xl)] bg-[var(--highlight)] text-[var(--highlight-ink)]"
                  >
                    <Icon className="size-11" strokeWidth={1.4} />
                  </span>
                  <h3 className="mt-6 text-3xl font-bold leading-tight sm:text-[2.25rem]">{item.title}</h3>
                  <p className="mt-3 text-[var(--brand-foreground)]/90">{item.body}</p>
                  <ul className="mt-5 space-y-2.5">
                    {item.points.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <CircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[var(--highlight-on-brand)]" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <Button asChild size="pill-sm" variant="highlight">
                      <Link href={panel.href}>
                        {item.cta}
                        <ArrowUpRight aria-hidden="true" className="size-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </TabsPrimitive.Content>
            );
          })}
        </TabsPrimitive.Root>
      </Container>
    </section>
  );
}
