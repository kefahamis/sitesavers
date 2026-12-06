import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { PHOTOS, type Photo } from "@/data/media";
import { InclusionRing } from "./inclusion-ring";
import { Tagline } from "./section-title";

/** The one place page width, rhythm and heading hierarchy are decided. */
export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`mx-auto w-full max-w-page px-4 sm:px-6 wide:max-w-page-wide ${className}`}>{children}</div>
  );
}

/**
 * A page band. Inner pages share the homepage rhythm: 120px top and bottom on
 * large screens, alternating with the tinted surface.
 */
export function Section({
  children,
  className = "",
  tinted = false,
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  tinted?: boolean;
  labelledBy?: string;
}) {
  return (
    <section
      aria-labelledby={labelledBy}
      className={`page-section ${tinted ? "page-section--tinted bg-[var(--surface)]" : ""} py-20 lg:py-[7.5rem] ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}

/** Tagline on a rule, then the heading: the same treatment as the homepage. */
export function SectionHeading({
  id,
  eyebrow,
  title,
  lead,
  align = "start",
  children,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: "start" | "center";
  children?: ReactNode;
}) {
  const centered = align === "center";
  return (
    <div
      className={`section-title flex flex-wrap items-end gap-6 ${centered ? "justify-center text-center" : "justify-between"}`}
    >
      <div className={centered ? "mx-auto max-w-[50rem]" : "max-w-[46rem]"}>
        {eyebrow ? <Tagline text={eyebrow} centered={centered} /> : null}
        <h2
          id={id}
          className={`section-title__heading ${eyebrow ? "mt-4" : ""} text-[2.1rem] font-extrabold leading-[1.18] tracking-tight sm:text-5xl sm:leading-[1.2]`}
        >
          {title}
        </h2>
        {lead ? <p className="section-title__lead mt-4 text-lg text-[var(--muted-foreground)]">{lead}</p> : null}
      </div>
      {children}
    </div>
  );
}

/**
 * Inner page banner: a photograph under the brand scrim, the page title
 * centred, and a breadcrumb back to the homepage. The scrim holds white text at
 * 7:1 or better over any part of the photograph.
 */
export function PageHeader({
  title,
  lead,
  eyebrow,
  photo = PHOTOS.audience,
  parent,
  current,
}: {
  title: string;
  lead: string;
  eyebrow: string;
  photo?: Photo;
  /** A section this page sits under, shown as a middle breadcrumb step. */
  parent?: { href: string; label: string };
  /** Breadcrumb label for this page when it differs from the eyebrow. */
  current?: string;
}) {
  return (
    <div className="page-header relative isolate overflow-hidden bg-[var(--brand-deep)] text-[var(--brand-foreground)]">
      {/* Texture behind the title; the page itself carries the content. */}
      <Image src={photo.src} alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[var(--brand-deep)]/[0.86]" />
      <svg
        aria-hidden="true"
        viewBox="0 0 240 200"
        className="page-header__shape absolute -bottom-6 -left-10 -z-10 hidden w-48 rotate-180 text-[var(--highlight)] lg:block"
      >
        <path d="M0 0H170C214 0 236 34 222 72C206 116 150 132 110 164C80 188 44 196 0 190Z" className="fill-current" />
      </svg>
      <InclusionRing
        tone="brand"
        className="page-header__shape page-header__shape--ring absolute right-[4%] top-10 -z-10 hidden w-28 opacity-50 xl:block"
      />

      {/* Reading order and visual order agree: where you are (breadcrumb), what
          this page is (eyebrow, then the title, the largest thing), then what it
          is for (lead). */}
      <Container className="page-header__inner py-16 text-center sm:py-20 lg:pb-32 lg:pt-24">
        <nav aria-label="Breadcrumb" className="page-header__breadcrumb">
          <ol className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm font-medium text-[var(--brand-foreground)]/85">
            <li>
              <Link href="/" className="inline-flex min-h-6 items-center underline underline-offset-4 hover:text-[var(--highlight-on-brand)]">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            {parent ? (
              <>
                <li>
                  <Link href={parent.href} className="inline-flex min-h-6 items-center underline underline-offset-4 hover:text-[var(--highlight-on-brand)]">
                    {parent.label}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
              </>
            ) : null}
            <li aria-current="page" className="font-semibold text-[var(--brand-foreground)]">
              {current ?? eyebrow}
            </li>
          </ol>
        </nav>
        <div className="mt-10 sm:mt-12">
          <Tagline text={eyebrow} centered colour="text-[var(--highlight-on-brand)]" />
        </div>
        <h1 className="mx-auto mt-4 max-w-[20ch] text-balance text-[2rem] font-extrabold leading-[1.06] tracking-tight min-[400px]:text-[2.375rem] sm:text-[3.5rem] lg:text-[4rem]">
          {title}
        </h1>
        <p className="mx-auto mt-6 max-w-[40rem] text-pretty text-lg leading-relaxed text-[var(--brand-foreground)]/90 sm:text-xl">
          {lead}
        </p>
      </Container>
    </div>
  );
}

/** A content card in the homepage family: 30px radius, white on the page. */
export function ContentCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`content-card rounded-[var(--radius-2xl)] bg-[var(--card)] p-7 shadow-[var(--shadow-2)] sm:p-[1.875rem] ${className}`}>
      {children}
    </div>
  );
}

/** Icon tile used by cards across the site. Decorative. */
export function IconTile({ children, tone = "surface" }: { children: ReactNode; tone?: "surface" | "highlight" }) {
  const colours =
    tone === "highlight"
      ? "bg-[var(--highlight)] text-[var(--highlight-ink)]"
      : "bg-[var(--surface)] text-[var(--primary)]";
  return (
    <span aria-hidden="true" className={`icon-tile grid size-20 shrink-0 place-items-center rounded-[var(--radius-xl)] ${colours}`}>
      {children}
    </span>
  );
}

/** Card title with the short rule under it, as on the homepage cards. */
export function CardTitle({
  children,
  as: Tag = "h3",
  id,
}: {
  children: ReactNode;
  as?: "h2" | "h3";
  id?: string;
}) {
  return (
    <Tag id={id} className="card-title text-2xl font-bold leading-snug">
      {children}
      <span aria-hidden="true" className="mt-1.5 block h-[3px] w-16 bg-[var(--highlight)]" />
    </Tag>
  );
}

/** A call-to-action band on the deep brand field, used at the foot of pages. */
export function CtaPanel({
  id,
  eyebrow,
  title,
  body,
  action,
  className = "",
}: {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  action: ReactNode;
  /** Add top spacing when the band before it is tinted. */
  className?: string;
}) {
  return (
    <section aria-labelledby={id} className={`cta-panel pb-20 lg:pb-[7.5rem] ${className}`}>
      <Container>
        <div className="relative isolate overflow-hidden rounded-[var(--radius-2xl)] bg-[var(--brand-deep)] px-7 py-12 text-[var(--brand-foreground)] sm:px-14 lg:py-16">
          <div
            aria-hidden="true"
            className="absolute -right-24 -top-24 -z-10 size-72 rounded-full bg-[var(--brand)]"
          />
          <div className="flex flex-wrap items-center justify-between gap-8">
            <div className="max-w-[40rem]">
              <Tagline text={eyebrow} colour="text-[var(--highlight-on-brand)]" />
              <h2 id={id} className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-[2.6rem]">
                {title}
              </h2>
              <p className="mt-4 text-lg text-[var(--brand-foreground)]/90">{body}</p>
            </div>
            {action}
          </div>
        </div>
      </Container>
    </section>
  );
}
