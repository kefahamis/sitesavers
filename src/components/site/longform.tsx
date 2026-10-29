import type { ReactNode } from "react";
import { CircleCheck } from "lucide-react";

import { CardTitle, Section } from "./page-shell";

export interface LongformPart {
  id: string;
  title: string;
  content: ReactNode;
}

/**
 * Long-form pages (statements, policies): an "On this page" index beside the
 * text, both on the homepage card family. The index is a real nav whose links
 * name the part they go to.
 */
export function Longform({ parts }: { parts: LongformPart[] }) {
  return (
    <Section tinted className="longform">
      <div className="grid items-start gap-7 lg:grid-cols-[18rem_1fr]">
        <nav
          aria-label="On this page"
          className="longform__index rounded-[var(--radius-2xl)] bg-[var(--brand-deep)] p-7 text-[var(--brand-foreground)] lg:sticky lg:top-32"
        >
          <p className="font-title text-lg font-bold">On this page</p>
          <span aria-hidden="true" className="mt-2 block h-[3px] w-12 bg-[var(--highlight)]" />
          <ol className="mt-5 space-y-1">
            {parts.map((part) => (
              <li key={part.id}>
                <a
                  href={`#${part.id}`}
                  className="flex min-h-10 items-center text-[var(--brand-foreground)]/90 underline-offset-4 hover:text-[var(--highlight-on-brand)] hover:underline"
                >
                  {part.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="longform__body space-y-12 rounded-[var(--radius-2xl)] bg-[var(--card)] p-7 shadow-[var(--shadow-2)] sm:p-12">
          {parts.map((part) => (
            <section key={part.id} aria-labelledby={part.id} className="longform__part scroll-mt-32">
              <CardTitle as="h2" id={part.id}>
                {part.title}
              </CardTitle>
              <div className="prose-measure mt-5 space-y-4 text-lg text-[var(--muted-foreground)]">{part.content}</div>
            </section>
          ))}
        </div>
      </div>
    </Section>
  );
}

/** A list with highlight check marks, as used on the homepage panels. */
export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="check-list space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <CircleCheck aria-hidden="true" className="mt-1 size-5 shrink-0 text-[var(--highlight-text)]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
