import type { Metadata } from "next";

import { PageHeader, Section } from "@/components/site/page-shell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Accessibility statement",
  description: "How accessible this website is, how it was tested, and what to do if something does not work.",
};

const COMMITMENTS = [
  "Every page can be operated with a keyboard alone, and the focus indicator is visible on every control.",
  "Text contrast is at least 4.5:1, and interface components at least 3:1, in both the light and dark themes.",
  "Every chart has a plain-language summary, a table view and a CSV download, so no information exists only as a picture.",
  "Colour is never the only way a meaning is conveyed; status carries an icon and a word as well.",
  "Pages are usable at 400% zoom and at 320px wide without horizontal scrolling.",
  "Animation respects the operating-system setting for reduced motion.",
  "Images carry meaningful alternative text, or are marked decorative so screen readers skip them.",
  "Link text says where the link goes. There is no 'click here' on this site.",
];

export default function AccessibilityPage() {
  return (
    <>
      <PageHeader
        eyebrow="Accessibility"
        title="Accessibility statement"
        lead="A network about disability inclusion is fairly judged on whether its own website is usable. This page says what we have done, what we have tested, and what to do when we get it wrong."
      />

      <Section>
        <div className="prose-measure space-y-6">
          <section aria-labelledby="standard-heading">
            <h2 id="standard-heading" className="text-2xl font-semibold">
              The standard we build to
            </h2>
            <p className="mt-3 text-[var(--muted-foreground)]">
              This site targets the Web Content Accessibility Guidelines 2.2 at Level AA.
              Accessibility is designed in from the first wireframe and checked at every build,
              rather than audited once at the end.
            </p>
          </section>

          <section aria-labelledby="commitments-heading">
            <h2 id="commitments-heading" className="text-2xl font-semibold">
              What that means in practice
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-[var(--muted-foreground)]">
              {COMMITMENTS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="testing-heading">
            <h2 id="testing-heading" className="text-2xl font-semibold">
              How it is tested
            </h2>
            <p className="mt-3 text-[var(--muted-foreground)]">
              Automated checks run on every build, and they find only part of the problem. The
              rest is manual: keyboard-only operation, 400% zoom, and the NVDA, VoiceOver and
              TalkBack screen readers, with testing by people who use assistive technology
              daily before any launch.
            </p>
            <p className="mt-3 text-[var(--muted-foreground)]">
              We do not use an accessibility overlay widget. Overlays are third-party scripts
              that sit on top of a finished site and try to patch it as it loads; they leave the
              underlying barriers in the markup and often conflict with the screen reader you
              already use.
            </p>
          </section>

          <section aria-labelledby="panel-heading">
            <h2 id="panel-heading" className="text-2xl font-semibold">
              The display preferences panel
            </h2>
            <p className="mt-3 text-[var(--muted-foreground)]">
              The control on the right-hand edge of every page opens our own display
              preferences: text size, increased contrast, reduced motion, underlined links and
              the dark theme. It is part of this site rather than a script bolted onto it, so
              each setting changes the same design variables the pages are built from, and your
              choice is kept in your browser.
            </p>
            <p className="mt-3 text-[var(--muted-foreground)]">
              It is not a substitute for the site working properly without it. Everything here
              is built to be usable with the panel untouched, and with your own browser or
              operating-system settings, which the site also follows.
            </p>
          </section>

          <section aria-labelledby="report-heading">
            <h2 id="report-heading" className="text-2xl font-semibold">
              If something does not work
            </h2>
            <p className="mt-3 text-[var(--muted-foreground)]">
              Email{" "}
              <a className="font-medium underline underline-offset-4" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
              {" "}and tell us the page and what happened. We acknowledge within two working days
              and give you a date for a fix. If you need any document on this site in another
              format, ask and we will produce it.
            </p>
          </section>
        </div>
      </Section>
    </>
  );
}
