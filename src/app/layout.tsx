import type { Metadata } from "next";
import { Atkinson_Hyperlegible_Next, Quicksand, Urbanist } from "next/font/google";

import { AccessibilityPanel } from "@/components/site/accessibility-panel";
import { BackToTop } from "@/components/site/back-to-top";
import { LocaleProvider } from "@/components/site/locale-provider";
import { SkipLink, UtilityBar } from "@/components/site/utility-bar";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { PREFS_PAINT_SCRIPT } from "@/lib/a11y-prefs";
import { SITE } from "@/lib/site";
import "./globals.css";

/**
 * Text face for everything that is not a heading: body copy, figures,
 * taglines, buttons and labels. Urbanist is a variable font (100–900) under the
 * Open Font Licence, so every weight in use gets a real cut.
 */
const body = Urbanist({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

/**
 * Title face: Quicksand, a variable font (300–700) under the Open Font
 * Licence. Headings ask for 600–800; anything above 700 uses its 700 cut.
 */
const title = Quicksand({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

/**
 * Readable face, used only when the visitor turns on "Readable font" in the
 * display preferences. Atkinson Hyperlegible (Braille Institute, Open Font
 * Licence) is drawn to keep easily confused letters apart: I l 1, O 0, b d p q.
 * Not preloaded, so visitors who never choose it never download it.
 */
const readable = Atkinson_Hyperlegible_Next({
  variable: "--font-readable",
  subsets: ["latin"],
  display: "swap",
  preload: false,
  // Next has no metrics for this face, so it cannot build a size-matched
  // fallback; the swap is a one-off for visitors who opt in.
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: {
    default: `${SITE.name}`,
    template: `%s — ${SITE.shortName}`,
  },
  description: SITE.tagline,
};

/**
 * Applies the theme and the reader's display preferences before first paint,
 * so a dark-mode or large-text visitor never sees the default flash past.
 * Falls back to the operating-system preference and survives storage being
 * unavailable.
 */
const themeScript = `(function(){try{var r=document.documentElement;var s=localStorage.getItem('kbdn-theme');var d=s?s==='dark':matchMedia('(prefers-color-scheme: dark)').matches;r.classList.toggle('dark',d);${PREFS_PAINT_SCRIPT}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${body.variable} ${title.variable} ${readable.variable} antialiased`}>
        <LocaleProvider>
          <SkipLink />
          <UtilityBar />

          <SiteHeader />

          <main id="main" tabIndex={-1} className="focus:outline-none">
            {children}
          </main>

          <SiteFooter />
          <BackToTop />
          <AccessibilityPanel />
        </LocaleProvider>
      </body>
    </html>
  );
}
