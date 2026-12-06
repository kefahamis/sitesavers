import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CircleCheck } from "lucide-react";

import { PageHeader, Section } from "@/components/site/page-shell";
import { RESOURCES } from "@/data/content";
import { PHOTOS } from "@/data/media";
import { RESOURCE_ONLINE } from "@/data/more-content";

export function generateStaticParams() {
  return RESOURCES.map((resource) => ({ id: resource.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const resource = RESOURCES.find((r) => r.id === id);
  return resource ? { title: resource.title, description: resource.summary } : {};
}

const link = "inline-flex items-center gap-1.5 font-semibold text-[var(--primary)] underline underline-offset-4";

/**
 * The online version of a resource: the document's content as a web page, so
 * it can be read with any screen reader, at any zoom and on any phone without
 * opening a file. The download sits beside it, never instead of it.
 */
export default async function ResourcePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const resource = RESOURCES.find((r) => r.id === id);
  if (!resource) notFound();
  const sections = RESOURCE_ONLINE[resource.id] ?? [];
  const isVideo = resource.fileFormat === "Video";
  const formatHref = `/contact?topic=format&about=${encodeURIComponent(resource.title)}#enquiry`;

  return (
    <>
      <PageHeader
        eyebrow={resource.type}
        title={resource.title}
        lead={resource.summary}
        photo={PHOTOS.listening}
        parent={{ href: "/resources", label: "Resources" }}
        current={isVideo ? "Transcript" : "Online version"}
      />

      <Section tinted labelledBy="resource-online-heading" className="resource-page">
        <div className="grid items-start gap-7 lg:grid-cols-[1fr_20rem]">
          <article className="rounded-[var(--radius-2xl)] bg-[var(--card)] p-7 shadow-[var(--shadow-2)] sm:p-12">
            <h2 id="resource-online-heading" className="text-3xl font-bold tracking-tight">
              {isVideo ? "What is said in the video" : "The online version"}
            </h2>
            <p className="mt-3 text-[var(--muted-foreground)]">
              Sample outline for the redesign demonstration. In the delivered site this is the
              document&apos;s full text.
            </p>
            <div className="prose-measure mt-8 space-y-10">
              {sections.map((section) => (
                <section key={section.heading} aria-labelledby={`${resource.id}-${section.heading}`.replace(/\W+/g, "-")}>
                  <h3 id={`${resource.id}-${section.heading}`.replace(/\W+/g, "-")} className="text-2xl font-bold">
                    {section.heading}
                  </h3>
                  <ul className="mt-4 space-y-3 text-lg">
                    {section.points.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <CircleCheck aria-hidden="true" className="mt-1 size-5 shrink-0 text-[var(--highlight-text)]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
            <p className="mt-10">
              <Link className={link} href="/resources">
                <ArrowLeft aria-hidden="true" className="size-4" />
                All resources
              </Link>
            </p>
          </article>

          <aside aria-label="About this resource" className="space-y-7 lg:sticky lg:top-32">
            <div className="rounded-[var(--radius-2xl)] bg-[var(--card)] p-7 shadow-[var(--shadow-2)]">
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-[var(--muted-foreground)]">For</dt>
                  <dd className="font-semibold">{resource.audience}</dd>
                </div>
                <div>
                  <dt className="text-[var(--muted-foreground)]">Published</dt>
                  <dd className="font-semibold">{resource.year}</dd>
                </div>
                <div>
                  <dt className="text-[var(--muted-foreground)]">Topics</dt>
                  <dd className="font-semibold">{resource.topics.join(", ")}</dd>
                </div>
              </dl>
            </div>

            <div id="download" className="scroll-mt-32 rounded-[var(--radius-2xl)] bg-[var(--card)] p-7 shadow-[var(--shadow-2)]">
              <h2 className="text-xl font-bold">{isVideo ? "The video" : "Download"}</h2>
              <p className="mt-3 text-sm text-[var(--muted-foreground)]">
                {isVideo
                  ? `${resource.fileSize}, with captions, this transcript and a Kenyan Sign Language inset. The recording is not included in this demonstration.`
                  : `${resource.fileFormat}, ${resource.fileSize}. The file is not included in this demonstration. In the delivered site every file is checked for headings, reading order, alt text and tags before it is published.`}
              </p>
            </div>

            <div className="rounded-[var(--radius-2xl)] bg-[var(--brand-deep)] p-7 text-[var(--brand-foreground)]">
              <h2 className="text-xl font-bold">Need another format?</h2>
              <p className="mt-3 text-sm text-[var(--brand-foreground)]/85">
                We will make this in large print, Easy Read, a Word file, audio or Braille, usually within two working days.
              </p>
              <p className="mt-4">
                <Link className="font-semibold text-[var(--brand-foreground)] underline underline-offset-4 hover:text-[var(--highlight-on-brand)]" href={formatHref}>
                  Ask for another format<span className="sr-only">: {resource.title}</span>
                </Link>
              </p>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
