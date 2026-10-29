import type { ReactNode } from "react";

/**
 * Tagline on a rule ending in a diamond, then the heading. The rules are
 * decoration only; the tagline is plain text to a screen reader.
 */
export function SectionTitle({
  id,
  eyebrow,
  title,
  lead,
  align = "start",
  tone = "page",
  className = "",
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  align?: "start" | "center";
  /** "brand" when the section sits on a brand-coloured field. */
  tone?: "page" | "brand";
  className?: string;
  children?: ReactNode;
}) {
  const centered = align === "center";
  const eyebrowColour = tone === "brand" ? "text-[var(--highlight-on-brand)]" : "text-[var(--highlight-text)]";
  const leadColour = tone === "brand" ? "text-[var(--brand-foreground)]/85" : "text-[var(--muted-foreground)]";

  return (
    <div className={`section-title ${centered ? "mx-auto max-w-[50rem] text-center" : "max-w-[42rem]"} ${className}`}>
      <Tagline text={eyebrow} centered={centered} colour={eyebrowColour} />
      <h2
        id={id}
        className="section-title__heading mt-4 text-[2.1rem] font-extrabold leading-[1.18] tracking-tight sm:text-5xl sm:leading-[1.2]"
      >
        {title}
      </h2>
      {lead ? <p className={`section-title__lead mt-4 text-lg ${leadColour}`}>{lead}</p> : null}
      {children}
    </div>
  );
}

export function Tagline({
  text,
  centered = false,
  colour = "text-[var(--highlight-text)]",
}: {
  text: string;
  centered?: boolean;
  colour?: string;
}) {
  return (
    <p className={`section-title__tagline flex items-center gap-3 font-display text-lg font-bold sm:text-xl ${centered ? "justify-center" : ""} ${colour}`}>
      <Rule />
      {text}
      {centered ? <Rule mirrored /> : null}
    </p>
  );
}

function Rule({ mirrored = false }: { mirrored?: boolean }) {
  return (
    <span aria-hidden="true" className={`relative block h-0.5 w-12 shrink-0 bg-current sm:w-16 ${mirrored ? "" : ""}`}>
      <span
        className={`absolute top-1/2 size-2 -translate-y-1/2 rotate-45 bg-current ${mirrored ? "left-0" : "right-0"}`}
      />
    </span>
  );
}
