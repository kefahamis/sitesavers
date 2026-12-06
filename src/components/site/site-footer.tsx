import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { CalendarDays, ChevronRight, Mail, MapPin, Phone } from "lucide-react";

import { NEWS } from "@/data/content";
import { KBDN_LOGO, PHOTOS } from "@/data/media";
import { NAV, SITE } from "@/lib/site";
import { NewsletterForm } from "./newsletter-form";
import { ReportProblemLink } from "./report-problem-link";

const UTILITY = [
  { href: "/contact", label: "Contact the secretariat" },
  { href: "/easy-read", label: "Easy Read" },
  { href: "/partners", label: "Partners" },
  { href: "/opportunities", label: "Opportunities" },
  { href: "/self-assessment", label: "Employer self-assessment" },
  { href: "/glossary", label: "Glossary" },
  { href: "/accessibility", label: "Accessibility statement" },
  { href: "/privacy", label: "Privacy and cookies" },
  { href: "/site-map", label: "Site map" },
];

const RECENT = NEWS.slice(0, 2);
const RECENT_PHOTOS = [PHOTOS.handshake, PHOTOS.breakfastTable];

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

const linkClass =
  "inline-flex min-h-8 items-center gap-1.5 text-[var(--brand-foreground)]/85 underline-offset-4 hover:text-[var(--brand-foreground)] hover:underline";

export function SiteFooter() {
  return (
    <footer className="site-footer relative isolate mt-24 overflow-hidden bg-[var(--brand-deep)] text-[var(--brand-foreground)]">
      {/* A photograph under a heavy brand scrim, as texture only. */}
      <Image src={PHOTOS.venue.src} alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[var(--brand-deep)]/[0.93]" />
      {/* Newsletter band. */}
      <div className="site-footer__newsletter border-b border-[var(--brand-foreground)]/15">
        <div className="mx-auto grid max-w-page wide:max-w-page-wide items-end gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_auto] lg:pt-[7rem] lg:pb-[4.5rem]">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-[2.25rem]">Get the network&rsquo;s quarterly update</h2>
            <p className="mt-2 max-w-[52ch] text-[var(--brand-foreground)]/80">
              New resources, upcoming events and what members reported, in one short email.
            </p>
          </div>
          <NewsletterForm />
        </div>
      </div>

      <div className="site-footer__columns mx-auto grid max-w-page wide:max-w-page-wide gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.4fr_1fr_1.4fr_1fr]">
        <div className="site-footer__brand">
          {/* The mark stays on white so its navy wordmark keeps its contrast. */}
          <span className="inline-block rounded-[var(--radius-sm)] bg-white px-3 py-2">
            <Image src={KBDN_LOGO.src} alt={SITE.name} width={KBDN_LOGO.width} height={KBDN_LOGO.height} className="h-11 w-auto" />
          </span>
          <p className="mt-5 max-w-[36ch] text-sm text-[var(--brand-foreground)]/80">{SITE.tagline}</p>
          <address className="mt-5 space-y-1 text-sm not-italic">
            <p className="inline-flex items-center gap-2">
              <MapPin aria-hidden="true" className="size-4 text-[var(--highlight-on-brand)]" />
              {SITE.address}
            </p>
            <p>
              <a className={linkClass} href={`mailto:${SITE.email}`}>
                <Mail aria-hidden="true" className="size-4 text-[var(--highlight-on-brand)]" />
                {SITE.email}
              </a>
            </p>
            <p>
              <a className={linkClass} href={`tel:${SITE.phone.replace(/\s/g, "")}`}>
                <Phone aria-hidden="true" className="size-4 text-[var(--highlight-on-brand)]" />
                {SITE.phone}
              </a>
            </p>
          </address>
        </div>

        <FooterColumn label="Sections" navLabel="Footer">
          {NAV.map((item) => (
            <li key={item.href}>
              <Link className={linkClass} href={item.href}>
                <ChevronRight aria-hidden="true" className="size-3.5 text-[var(--highlight-on-brand)]" />
                {item.label}
              </Link>
            </li>
          ))}
        </FooterColumn>

        <div className="site-footer__column site-footer__news">
          <h2 className="font-title text-lg font-bold">Latest news</h2>
          <span aria-hidden="true" className="mt-2 block h-[3px] w-8 rounded-full bg-[var(--highlight)]" />
          <ul className="mt-5 space-y-5">
            {RECENT.map((item, index) => (
              <li key={item.id} className="flex gap-4">
                <span className="relative size-16 shrink-0 overflow-hidden rounded-[var(--radius)]">
                  <Image src={RECENT_PHOTOS[index].src} alt="" fill sizes="4rem" className="object-cover" />
                </span>
                <span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-[var(--brand-foreground)]/75">
                    <CalendarDays aria-hidden="true" className="size-3.5 text-[var(--highlight-on-brand)]" />
                    <time dateTime={item.date}>{formatDate(item.date)}</time>
                  </span>
                  <Link href={`/news/${item.slug}`} className="mt-1 block text-sm font-semibold leading-snug underline-offset-4 hover:underline">
                    {item.title}
                  </Link>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <FooterColumn label="This site" navLabel="Site information">
          {UTILITY.map((item) => (
            <li key={item.href}>
              <Link className={linkClass} href={item.href}>
                <ChevronRight aria-hidden="true" className="size-3.5 text-[var(--highlight-on-brand)]" />
                {item.label}
              </Link>
            </li>
          ))}
        </FooterColumn>
      </div>

      <div className="site-footer__bottom bg-[var(--brand)]">
        <div className="mx-auto flex max-w-page wide:max-w-page-wide flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4 pl-4 pr-24 text-sm sm:pl-6 sm:pr-28">
          <p className="text-[var(--brand-foreground)]/85">Demonstration site for a redesign proposal. Not KBDN data.</p>
          <ul className="flex flex-wrap gap-x-5">
            <li>
              <ReportProblemLink className={linkClass}>Report a problem with this page</ReportProblemLink>
            </li>
            <li>
              <Link className={linkClass} href="/accessibility">
                Accessibility
              </Link>
            </li>
            <li>
              <Link className={linkClass} href="/privacy">
                Privacy
              </Link>
            </li>
            <li>
              <Link className={linkClass} href="/site-map">
                Site map
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ label, navLabel, children }: { label: string; navLabel: string; children: ReactNode }) {
  return (
    <nav aria-label={navLabel} className="site-footer__column">
      <h2 className="font-title text-lg font-bold">{label}</h2>
      <span aria-hidden="true" className="mt-2 block h-[3px] w-8 rounded-full bg-[var(--highlight)]" />
      <ul className="mt-5 space-y-1.5 text-sm">{children}</ul>
    </nav>
  );
}
