import type { Metadata } from "next";

import { PageHeader, Section } from "@/components/site/page-shell";
import { Badge } from "@/components/ui/badge";
import { NEWS } from "@/data/content";

export const metadata: Metadata = {
  title: "News",
  description: "Updates, member stories, policy submissions and press statements from the network.",
};

export default function NewsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Newsroom"
        title="What the network is saying and doing"
        lead="Updates from the secretariat, stories from members, and the positions we have taken publicly."
      />

      <Section>
        <ul className="grid gap-6">
          {NEWS.map((item) => (
            <li key={item.id}>
              <article className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] p-6 shadow-[var(--shadow-1)]">
                <div className="flex flex-wrap items-center gap-3 text-sm text-[var(--muted-foreground)]">
                  <Badge variant="outline">{item.category}</Badge>
                  <time dateTime={item.date}>
                    {new Date(item.date).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </time>
                  <span>{item.readingMinutes} minute read</span>
                </div>
                <h2 className="mt-3 text-2xl font-semibold">{item.title}</h2>
                <p className="mt-3 max-w-[70ch] text-[var(--muted-foreground)]">{item.summary}</p>
              </article>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
