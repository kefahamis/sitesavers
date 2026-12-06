import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Clock, Tag } from "lucide-react";

import { PageHeader, Section } from "@/components/site/page-shell";
import { NEWS } from "@/data/content";
import { PHOTOS } from "@/data/media";

export function generateStaticParams() {
  return NEWS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = NEWS.find((n) => n.slug === slug);
  return item ? { title: item.title, description: item.summary } : {};
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

const link = "inline-flex items-center gap-1.5 font-semibold text-[var(--primary)] underline underline-offset-4";

export default async function NewsArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = NEWS.find((n) => n.slug === slug);
  if (!item) notFound();

  return (
    <>
      <PageHeader
        eyebrow={item.category}
        title={item.title}
        lead={item.summary}
        photo={PHOTOS.conversation}
        parent={{ href: "/news", label: "News" }}
        current="Article"
      />

      <Section tinted labelledBy="article-heading" className="news-article">
        <article className="mx-auto max-w-[46rem] rounded-[var(--radius-2xl)] bg-[var(--card)] p-7 shadow-[var(--shadow-2)] sm:p-12">
          <h2 id="article-heading" className="sr-only">
            The article
          </h2>
          <p className="flex flex-wrap gap-x-5 gap-y-1 text-[var(--muted-foreground)]">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays aria-hidden="true" className="size-4 text-[var(--highlight-text)]" />
              <time dateTime={item.date}>{formatDate(item.date)}</time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Tag aria-hidden="true" className="size-4 text-[var(--highlight-text)]" />
              {item.category}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock aria-hidden="true" className="size-4 text-[var(--highlight-text)]" />
              {item.readingMinutes} minute read
            </span>
          </p>
          <div className="prose-measure mt-8 space-y-5 text-lg leading-relaxed">
            {item.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-8 rounded-[var(--radius)] bg-[var(--surface)] p-4 text-sm text-[var(--muted-foreground)]">
            Sample article for the redesign demonstration. Need it in large print, audio, Easy Read or another format?{" "}
            <Link className={link} href={`/contact?topic=format&about=${encodeURIComponent(item.title)}#enquiry`}>
              Ask for another format
            </Link>
          </p>
          <p className="mt-8">
            <Link className={link} href="/news">
              <ArrowLeft aria-hidden="true" className="size-4" />
              All news and statements
            </Link>
          </p>
        </article>
      </Section>
    </>
  );
}
