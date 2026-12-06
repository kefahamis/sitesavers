import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Clock, Tag } from "lucide-react";

import { PageHeader, Section, SectionHeading } from "@/components/site/page-shell";
import { NEWS } from "@/data/content";
import { PHOTOS } from "@/data/media";

export const metadata: Metadata = {
  title: "News",
  description: "Updates, member stories, policy submissions and press statements from the network.",
};

// Card photographs are texture; they do not depict the story beside them.
const CARD_PHOTOS = [PHOTOS.conversation, PHOTOS.listening, PHOTOS.breakfastTable, PHOTOS.mingle];
const dayOf = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "2-digit" });
const monthOf = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { month: "short" });

export default function NewsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Newsroom"
        title="What the network is saying and doing"
        lead="Updates from the secretariat, stories from members, and the positions we have taken publicly."
        photo={PHOTOS.conversation}
      />

      <Section labelledBy="news-heading" className="news-list">
        <SectionHeading id="news-heading" eyebrow="Latest" title="News and statements" align="center" />
        <ul className="news-list__grid mt-12 grid gap-7 md:grid-cols-2">
          {NEWS.map((item, index) => (
            <li key={item.id}>
              <article className="news-card flex h-full flex-col overflow-hidden rounded-[var(--radius-2xl)] bg-[var(--card)] shadow-[var(--shadow-2)] ring-1 ring-[var(--border)]">
                <div className="news-card__photo relative aspect-[16/9] overflow-hidden rounded-[var(--radius-2xl)]">
                  <Image
                    src={CARD_PHOTOS[index % CARD_PHOTOS.length].src}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="news-card__body flex flex-1 flex-col p-[1.875rem]">
                  <div className="flex items-center gap-4">
                    <time
                      dateTime={item.date}
                      className="news-card__date flex h-[3.75rem] w-14 shrink-0 flex-col items-center justify-center rounded-[var(--radius-lg)] bg-[var(--primary)] leading-none text-[var(--primary-foreground)]"
                    >
                      <span className="font-display text-2xl font-bold">{dayOf(item.date)}</span>
                      <span className="mt-1 text-sm font-semibold">{monthOf(item.date)}</span>
                    </time>
                    <p className="flex flex-wrap gap-x-4 gap-y-1 text-[var(--muted-foreground)]">
                      <span className="inline-flex items-center gap-1.5">
                        <Tag aria-hidden="true" className="size-4 text-[var(--highlight-text)]" />
                        {item.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock aria-hidden="true" className="size-4 text-[var(--highlight-text)]" />
                        {item.readingMinutes} minute read
                      </span>
                    </p>
                  </div>
                  <h3 className="mt-5 text-2xl font-bold leading-snug">
                    {/* The heading is the link, so the card's name is read once, not twice. */}
                    <Link href={`/news/${item.slug}`} className="underline-offset-4 hover:text-[var(--primary)] hover:underline">
                      {item.title}
                    </Link>
                  </h3>
                  <p className="mt-3 flex-1 text-[var(--muted-foreground)]">{item.summary}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
