import type { SVGProps } from "react";

/**
 * Custom glyphs for the accessibility tool, drawn on the same 24px grid,
 * round caps and joins as the lucide set they sit beside, so the panel reads
 * as one family. All are decorative (aria-hidden): every control has words.
 */

type IconProps = SVGProps<SVGSVGElement> & { strokeWidth?: number };

function Svg({ children, strokeWidth = 1.75, ...props }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {children}
    </svg>
  );
}

/**
 * The universal access figure: a person with arms outstretched, the
 * international symbol for accessibility in general rather than for one
 * disability. `ring` draws the enclosing circle for use on its own.
 */
export function UniversalAccessIcon({ ring = false, ...props }: IconProps & { ring?: boolean }) {
  return (
    <Svg {...props}>
      {ring ? <circle cx="12" cy="12" r="10.25" /> : null}
      <circle cx="12" cy="6.4" r="1.75" fill="currentColor" stroke="none" />
      <path d="M5.75 9.1c2.1.6 4.2.9 6.25.9s4.15-.3 6.25-.9" strokeWidth={(props.strokeWidth ?? 1.75) + 0.35} />
      <path d="M12 10v3.6" strokeWidth={(props.strokeWidth ?? 1.75) + 0.6} />
      <path d="M12 13.4l-2.6 5.1M12 13.4l2.6 5.1" strokeWidth={(props.strokeWidth ?? 1.75) + 0.35} />
    </Svg>
  );
}

/** Text size: a large and a small T, as on a type specimen. */
export function TextSizeIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M3 5.5h10M8 5.5v13" />
      <path d="M13.5 11h7M17 11v7.5" />
    </Svg>
  );
}

/** Letter spacing: V and A held apart, with the gap marked beneath. */
export function LetterSpacingIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M3 4.5l3 9 3-9" />
      <path d="M13 13.5l3.5-9 3.5 9M14.3 10.3h4.4" />
      <path d="M4 19h16M6 17l-2 2 2 2M18 17l2 2-2 2" />
    </Svg>
  );
}

/** Line spacing: three lines with a vertical measure beside them. */
export function LineSpacingIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M10 6h11M10 12h11M10 18h11" />
      <path d="M4.5 4v16M2.5 6l2-2 2 2M2.5 18l2 2 2-2" />
    </Svg>
  );
}

/** Reading guide: lines of text with one held inside a frame. */
export function ReadingGuideIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M6 5h12M6 19h12" opacity="0.5" />
      <rect x="2.5" y="9" width="19" height="6" rx="2" />
      <path d="M6 12h12" />
    </Svg>
  );
}

/** Highlight headings: an H with a marker stroke behind it. */
export function HeadingMarkIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3" y="13" width="18" height="6" rx="1.5" fill="currentColor" opacity="0.22" stroke="none" />
      <path d="M7 5v12M17 5v12M7 11h10" />
    </Svg>
  );
}
