import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";

import { LocaleProvider } from "@/components/site/locale-provider";
import { SkipLink, UtilityBar } from "@/components/site/utility-bar";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { SITE } from "@/lib/site";
import "./globals.css";

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const display = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE.name}`,
    template: `%s — ${SITE.shortName}`,
  },
  description: SITE.tagline,
};

/**
 * Sets the theme before first paint so a dark-mode viewer never gets a white
 * flash. Falls back to the operating-system preference when no choice is
 * stored, and survives storage being unavailable.
 */
const themeScript = `(function(){try{var s=localStorage.getItem('kbdn-theme');var d=s?s==='dark':matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d);}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${body.variable} ${display.variable} antialiased`}>
        <LocaleProvider>
          <SkipLink />
          <UtilityBar />

          <SiteHeader />

          <main id="main" tabIndex={-1} className="focus:outline-none">
            {children}
          </main>

          <SiteFooter />
        </LocaleProvider>
      </body>
    </html>
  );
}
