import { Hand } from "lucide-react";
import type { ReactNode } from "react";

/**
 * A Kenyan Sign Language version of a page's key message.
 *
 * With a recording (`src`), it is a native video player: controls always
 * shown, never autoplaying, captions on by default, and the text of what is
 * signed beside it. Without one, it says plainly that the video is still to be
 * filmed with a Deaf presenter, and shows the same text, so there is never a
 * player with nothing behind it.
 */
export function SignLanguageSummary({
  id,
  title,
  children,
  src,
  captions,
  poster,
}: {
  id: string;
  title: string;
  /** What the video says, in English. Always shown. */
  children: ReactNode;
  src?: string;
  /** WebVTT captions for the voice-over. */
  captions?: string;
  poster?: string;
}) {
  return (
    <section aria-labelledby={id} className="ksl-summary grid gap-6 rounded-[var(--radius-2xl)] bg-[var(--card)] p-6 shadow-[var(--shadow-2)] ring-1 ring-[var(--border)] sm:p-8 md:grid-cols-[minmax(0,22rem)_1fr]">
      <div className="ksl-summary__media">
        {src ? (
          <video controls preload="none" poster={poster} className="aspect-video w-full rounded-[var(--radius-lg)] bg-[var(--brand-deep)]">
            <source src={src} type="video/mp4" />
            {captions ? <track kind="captions" src={captions} srcLang="en" label="English" default /> : null}
          </video>
        ) : (
          <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 rounded-[var(--radius-lg)] bg-[var(--brand-deep)] p-5 text-center text-[var(--brand-foreground)]">
            <Hand aria-hidden="true" className="size-12 text-[var(--highlight-on-brand)]" strokeWidth={1.4} />
            <p className="text-sm font-semibold">Video to be filmed with a Deaf presenter before launch</p>
          </div>
        )}
      </div>
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-[var(--highlight-text)]">Kenyan Sign Language</p>
        <h2 id={id} className="mt-2 text-2xl font-bold leading-snug">
          {title}
        </h2>
        <div className="mt-4 space-y-3 text-[var(--muted-foreground)]">{children}</div>
      </div>
    </section>
  );
}
