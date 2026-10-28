"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";

import { CarouselDots, CarouselTrack, useCarousel } from "@/components/motion/carousel";
import { useReducedMotion } from "@/components/motion/use-reduced-motion";
import { Container } from "@/components/site/page-shell";
import { useLocale } from "@/components/site/locale-provider";
import { Button } from "@/components/ui/button";
import { PHOTOS, type Photo } from "@/data/media";

const SLIDE_PHOTOS: Photo[] = [PHOTOS.tableCheer, PHOTOS.stagePanel, PHOTOS.audience];

/**
 * Hero slider. Three slides on a snap-scrolling track; it never advances on its
 * own, so there is nothing to pause. The brand gradient keeps the text column
 * on at least 85% brand purple, which holds white at 10:1 and gold at 5:1 over
 * the brightest part of any photograph.
 */
export function Hero() {
  const scope = useRef<HTMLElement>(null);
  const { t } = useLocale();
  const reduced = useReducedMotion();
  const carousel = useCarousel();
  const slides = t.homepage.slides;

  const actions = [
    [
      { href: "/membership#apply", label: t.join },
      { href: "/resources", label: t.hero.explore },
    ],
    [
      { href: "/membership", label: t.routes.membershipCta },
      { href: "/membership#members", label: t.homepage.slideActions.membersCta },
    ],
    [
      { href: "/impact", label: t.routes.impactCta },
      { href: "/impact#learning-heading", label: t.homepage.slideActions.evidenceCta },
    ],
  ];

  useGSAP(
    () => {
      if (reduced) return;
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
        timeline
          .from("[data-hero='photo']", { scale: 1.08, duration: 1.6 }, 0)
          .from("[data-hero='eyebrow']", { opacity: 0, y: -40, duration: 0.7 }, 0.2)
          .from("[data-hero='title']", { opacity: 0, y: -50, duration: 0.8 }, 0.3)
          .from("[data-hero='lead']", { opacity: 0, y: 40, duration: 0.7 }, 0.45)
          .from("[data-hero='actions'] > *", { opacity: 0, y: 30, duration: 0.6, stagger: 0.08 }, 0.6)
          .from("[data-hero='shape']", { opacity: 0, scale: 0.8, duration: 0.9, stagger: 0.1 }, 0.4);
        return () => timeline.kill();
      });
      return () => media.revert();
    },
    { scope, dependencies: [reduced] },
  );

  return (
    <section
      ref={scope}
      aria-roledescription="carousel"
      aria-label={t.homepage.heroCarousel}
      className="home-hero relative isolate bg-[var(--brand-deep)] text-[var(--brand-foreground)]"
    >
      <CarouselTrack carousel={carousel} label={t.homepage.heroCarousel}>
        {slides.map((slide, index) => {
          const Heading = index === 0 ? "h1" : "h2";
          const first = index === 0;
          return (
            <li
              key={slide.title}
              aria-roledescription="slide"
              aria-label={`${t.homepage.slide} ${index + 1} of ${slides.length}`}
              className="home-hero__slide relative isolate w-full shrink-0 snap-start overflow-hidden"
            >
              <div data-hero={first ? "photo" : undefined} className="absolute inset-0 -z-20">
                <Image
                  src={SLIDE_PHOTOS[index].src}
                  alt={SLIDE_PHOTOS[index].alt}
                  fill
                  priority={first}
                  sizes="100vw"
                  className="object-cover object-[70%_40%]"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-[var(--brand-deep)]/85 lg:bg-transparent lg:bg-gradient-to-r lg:from-[var(--brand-deep)] lg:from-10% lg:via-[var(--brand-deep)]/85 lg:via-55% lg:to-[var(--brand-deep)]/20"
              />
              <HeroShapes animate={first} />

              <Container className="home-hero__content pb-40 pt-24 sm:pt-32 lg:pb-[13.5rem] lg:pt-[9.5rem]">
                <div className="max-w-[46rem]">
                  <p
                    data-hero={first ? "eyebrow" : undefined}
                    className="flex items-center gap-3 font-display text-xl font-bold text-[var(--gold)] sm:text-2xl"
                  >
                    <span aria-hidden="true" className="relative block h-0.5 w-16 shrink-0 bg-current">
                      <span className="absolute right-0 top-1/2 size-2 -translate-y-1/2 rotate-45 bg-current" />
                    </span>
                    {slide.eyebrow}
                  </p>
                  <Heading
                    data-hero={first ? "title" : undefined}
                    className="mt-4 text-[2.75rem] font-extrabold leading-[1.08] tracking-tight sm:text-[4rem] lg:text-[5.25rem]"
                  >
                    {slide.title}
                  </Heading>
                  <p
                    data-hero={first ? "lead" : undefined}
                    className="mt-5 max-w-[38rem] text-lg leading-relaxed text-[var(--brand-foreground)]/90"
                  >
                    {slide.lead}
                  </p>
                  <div data-hero={first ? "actions" : undefined} className="mt-8 flex flex-wrap items-center gap-4">
                    <Button asChild size="pill" variant="gold">
                      <Link href={actions[index][0].href}>
                        {actions[index][0].label}
                        <ArrowUpRight aria-hidden="true" className="size-4" />
                      </Link>
                    </Button>
                    <Button
                      asChild
                      size="pill"
                      className="bg-[var(--brand)] text-[var(--brand-foreground)] hover:bg-[var(--gold)] hover:text-[var(--gold-ink)]"
                    >
                      <Link href={actions[index][1].href}>{actions[index][1].label}</Link>
                    </Button>
                  </div>
                </div>
              </Container>
            </li>
          );
        })}
      </CarouselTrack>

      {/* The raised tab that the next band rises into, carrying the slide dots. */}
      <div className="home-hero__tab-rail pointer-events-none absolute inset-x-0 bottom-0 z-10">
        <div className="relative mx-auto flex max-w-page wide:max-w-page-wide justify-center px-4 sm:px-6 lg:justify-end lg:pr-[14%]">
          <div className="home-hero__tab pointer-events-auto relative h-16 w-[22rem] max-w-full">
            <svg
              aria-hidden="true"
              viewBox="0 0 352 64"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full fill-[var(--background)]"
            >
              <path d="M0 64C38 64 46 0 96 0H256C306 0 314 64 352 64Z" />
            </svg>
            <CarouselDots carousel={carousel} label={t.homepage.slide} className="relative h-full pt-3" />
          </div>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="home-hero__corner absolute bottom-0 right-0 z-10 hidden h-16 w-24 bg-[var(--gold)] [clip-path:polygon(100%_0,100%_100%,0_100%)] lg:block"
      />
    </section>
  );
}

/** The gold blob top left and the brushed heart on the right. Decoration only. */
function HeroShapes({ animate }: { animate: boolean }) {
  const shape = animate ? "shape" : undefined;
  return (
    <>
      <svg
        aria-hidden="true"
        data-hero={shape}
        viewBox="0 0 240 200"
        className="home-hero__shape home-hero__shape--blob absolute -left-10 -top-6 -z-10 hidden w-56 text-[var(--gold)] lg:block"
      >
        <path d="M0 0H170C214 0 236 34 222 72C206 116 150 132 110 164C80 188 44 196 0 190Z" className="fill-current" />
        <path
          d="M0 30H150C190 30 214 58 202 92C188 130 140 148 102 178C74 200 40 210 0 206"
          className="fill-none stroke-[var(--brand-foreground)]"
          strokeWidth="3"
        />
      </svg>
      <svg
        aria-hidden="true"
        data-hero={shape}
        viewBox="0 0 200 200"
        className="home-hero__shape home-hero__shape--heart absolute right-[2%] top-[22%] -z-10 hidden w-64 rotate-12 text-[var(--gold)] opacity-90 xl:block"
      >
        <path
          d="M100 176C40 132 14 98 18 64C22 34 50 18 76 26C90 30 98 42 100 54C104 40 116 28 132 24C162 18 186 40 182 74C178 108 150 140 100 176Z"
          className="fill-none stroke-current"
          strokeWidth="14"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="420 30 60 18"
        />
      </svg>
    </>
  );
}
