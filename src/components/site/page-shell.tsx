import type { ReactNode } from "react";

/** The one place page width, rhythm and heading hierarchy are decided. */
export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 ${className}`}>{children}</div>;
}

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
      className={`py-14 sm:py-20 ${tinted ? "bg-[var(--surface)]" : ""} ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  lead,
  children,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  lead?: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div className="max-w-[56ch]">
        {eyebrow ? (
          <p className="text-sm font-semibold uppercase tracking-wide text-[var(--gold-text)]">{eyebrow}</p>
        ) : null}
        <h2 id={id} className="mt-2 text-3xl font-bold sm:text-4xl">
          {title}
        </h2>
        {lead ? <p className="mt-4 text-lg text-[var(--muted-foreground)]">{lead}</p> : null}
      </div>
      {children}
    </div>
  );
}

export function PageHeader({
  title,
  lead,
  eyebrow,
}: {
  title: string;
  lead: string;
  eyebrow: string;
}) {
  return (
    <div className="border-b border-[var(--border)] bg-[var(--surface)]">
      <Container className="py-14 sm:py-20">
        <p className="text-sm font-semibold uppercase tracking-wide text-[var(--gold-text)]">{eyebrow}</p>
        <h1 className="mt-3 max-w-[22ch] text-4xl font-bold sm:text-5xl">{title}</h1>
        <p className="prose-measure mt-5 text-lg text-[var(--muted-foreground)]">{lead}</p>
      </Container>
    </div>
  );
}
