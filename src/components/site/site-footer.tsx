import Link from "next/link";

import { NAV, SITE } from "@/lib/site";

const UTILITY = [
  { href: "/contact", label: "Contact the secretariat" },
  { href: "/accessibility", label: "Accessibility statement" },
  { href: "/privacy", label: "Privacy and cookies" },
];

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="font-display text-lg font-semibold">{SITE.name}</p>
          <p className="mt-3 max-w-[46ch] text-sm text-[var(--muted-foreground)]">{SITE.tagline}</p>
          <address className="mt-5 not-italic text-sm">
            <p>{SITE.address}</p>
            <p className="mt-1">
              <a className="underline underline-offset-4 hover:text-[var(--primary)]" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
            </p>
            <p className="mt-1">
              <a className="underline underline-offset-4 hover:text-[var(--primary)]" href={`tel:${SITE.phone.replace(/\s/g, "")}`}>
                {SITE.phone}
              </a>
            </p>
          </address>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold">Sections</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link className="underline-offset-4 hover:underline" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Site information">
          <h2 className="text-sm font-semibold">This site</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {UTILITY.map((item) => (
              <li key={item.href}>
                <Link className="underline-offset-4 hover:underline" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-[var(--border)]">
        <div className="mx-auto max-w-6xl px-4 py-5 text-sm text-[var(--muted-foreground)] sm:px-6">
          <p>Demonstration site for a redesign proposal. Not KBDN data.</p>
        </div>
      </div>
    </footer>
  );
}
