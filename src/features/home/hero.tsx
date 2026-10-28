"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";

import { CountUp } from "@/components/motion/count-up";
import { useLocale } from "@/components/site/locale-provider";
import { Button } from "@/components/ui/button";
import { PHOTOS } from "@/data/media";
import { HEADLINE_INDICATORS } from "@/data/indicators";

const INDICATOR_KEYS = ["members", "events", "participants", "resources"] as const;

/**
 * Flat brand colour, one photograph bleeding to the edge, figures set as data
 * on hairlines. No gradient wash, no frosted panel, no floating card — the
 * hierarchy is carried by type size and space.
 */
export function Hero() {
  const scope = useRef<HTMLDivElement>(null);
  const { t } = useLocale();

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
        timeline
          .from("[data-hero='eyebrow']", { opacity: 0, y: 12, duration: 0.5 })
          .from("[data-hero='title']", { opacity: 0, y: 24, duration: 0.7 }, "-=0.3")
          .from("[data-hero='lead']", { opacity: 0, y: 16, duration: 0.6 }, "-=0.45")
          .from("[data-hero='actions'] > *", { opacity: 0, y: 12, duration: 0.45, stagger: 0.07 }, "-=0.4")
          .from("[data-hero='figure'] > *", { opacity: 0, y: 14, duration: 0.5, stagger: 0.06 }, "-=0.3")
          .from("[data-hero='photo']", { opacity: 0, duration: 0.8 }, 0.1);
        return () => timeline.kill();
      });

      return () => media.revert();
    },
    { scope },
  );

  return (
    <div ref={scope} className="bg-[var(--brand)] text-[var(--brand-foreground)]">
      <div className="grid lg:grid-cols-[1fr_44%]">
        <div className="flex items-center px-4 py-16 sm:px-6 sm:py-20 lg:py-28 lg:pl-[max(1.5rem,calc((100vw-72rem)/2))] lg:pr-16">
          <div className="w-full max-w-[36rem]">
            <p
              data-hero="eyebrow"
              className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--gold)]"
            >
              {t.hero.eyebrow}
            </p>

            <h1
              data-hero="title"
              className="mt-5 text-[2.6rem] font-bold leading-[1.04] tracking-tight sm:text-[3.4rem] lg:text-[3.9rem]"
            >
              {t.hero.title}
            </h1>

            <p data-hero="lead" className="mt-6 max-w-[48ch] text-lg leading-relaxed text-[var(--brand-foreground)]/75">
              {t.hero.lead}
            </p>

            <div data-hero="actions" className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Button asChild size="lg" variant="gold">
                <Link href="/membership#apply">
                  {t.join}
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="onBrand">
                <Link href="/resources">{t.hero.explore}</Link>
              </Button>
            </div>

            {/* Figures as data on a rule, not as four little boxes. */}
            <dl
              data-hero="figure"
              className="mt-14 grid grid-cols-2 gap-px border-t border-[var(--brand-foreground)]/25 sm:grid-cols-4"
            >
              {HEADLINE_INDICATORS.map((indicator, index) => (
                <div key={indicator.id} className="border-b border-[var(--brand-foreground)]/15 py-5 pr-6 sm:border-b-0">
                  <dd className="font-display text-3xl font-bold tabular-nums leading-none">
                    <CountUp value={indicator.value} />
                  </dd>
                  <dt className="mt-2 text-xs uppercase leading-snug tracking-[0.08em] text-[var(--brand-foreground)]/65">
                    {t.indicators[INDICATOR_KEYS[index]]}
                  </dt>
                </div>
              ))}
            </dl>

            <p className="mt-6 text-sm text-[var(--brand-foreground)]/65">{t.hero.footnote}</p>
          </div>
        </div>

        <div data-hero="photo" className="relative min-h-[18rem] lg:min-h-0">
          <Image
            src={PHOTOS.speakers.src}
            alt={PHOTOS.speakers.alt}
            width={PHOTOS.speakers.width}
            height={PHOTOS.speakers.height}
            priority
            sizes="(max-width: 1024px) 100vw, 44vw"
            className="absolute inset-0 h-full w-full object-cover object-[55%_28%]"
          />
        </div>
      </div>
    </div>
  );
}
