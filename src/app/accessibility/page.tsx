import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { CheckList, Longform } from "@/components/site/longform";
import { PageHeader } from "@/components/site/page-shell";
import { PHOTOS } from "@/data/media";
import { BarrierReportForm } from "@/features/accessibility/barrier-report-form";
import { SITE } from "@/lib/site";

/** Who each part of the site and the panel is for. Needs, not diagnoses: most people fit several rows, and the rows overlap. */
const WHO_IT_HELPS: { who: string; site: string; panel: string }[] = [
  { who: "Blind, or using a screen reader", site: "Headings and landmarks, alt text, every chart as a written summary and a table, CSV downloads, labelled forms, Braille on request.", panel: "Not needed: your screen reader leads. The panel is fully usable by keyboard and screen reader if you want it." },
  { who: "Low vision", site: "Contrast of at least 4.5:1, reflow at 320px with browser zoom, large print on request.", panel: "Text size, colour themes including yellow on black, increased contrast, stronger focus outline, large cursor, read aloud." },
  { who: "Colour vision differences", site: "Colour never carries meaning alone: charts use texture and labels, statuses use symbols and words.", panel: "Colour themes, muted colour or greyscale." },
  { who: "Deaf or hard of hearing", site: "Kenyan Sign Language summaries with captions, SMS, WhatsApp and KSL video calls, no voice-only content.", panel: "Links to sign language contact and Easy Read." },
  { who: "Deafblind", site: "Everything works through a screen reader with a Braille display; Braille documents on request.", panel: "Not needed; increased contrast and large text for anyone with some sight." },
  { who: "Dyslexia, or reading is tiring", site: "Plain language, short paragraphs, left-aligned text, a glossary.", panel: "Readable font, line and letter spacing, shorter lines, reading guide or mask, read aloud." },
  { who: "Learning or intellectual disability", site: "Easy Read pages and summaries with pictures, one idea per sentence.", panel: "Read aloud, Easy Read link, highlighted headings, jump to a section." },
  { who: "Autistic, ADHD, anxiety or a mental health condition", site: "Predictable layout, no time limits, clear error messages. The one moving element, the member logo rail, has a pause button.", panel: "Calmer page profile: no motion, muted colour, no decorative images; reading mask." },
  { who: "Photosensitive epilepsy or migraine", site: "Nothing flashes or autoplays. The member logo rail moves slowly, has a pause button, and stays still under reduced motion.", panel: "Reduce motion, muted colour, dark theme." },
  { who: "Physical or motor disability, or tremor", site: "Every task by keyboard alone, visible focus, targets at least 24px, no drag-only actions.", panel: "Larger click targets (44px), large cursor, stronger focus outline." },
  { who: "Speech disability", site: "No task needs a phone call: forms, email, SMS and WhatsApp throughout.", panel: "Not needed." },
];

function WhoItHelps() {
  return (
    <div className="not-prose my-6 overflow-x-auto rounded-[var(--radius)] ring-1 ring-[var(--border)]" tabIndex={0} role="region" aria-label="Who each feature helps, table">
      <table className="w-full min-w-[42rem] border-collapse text-left text-base">
        <caption className="bg-[var(--surface)] px-4 py-3 text-left font-semibold">
          Who each feature helps. Needs overlap, and most people use several rows.
        </caption>
        <thead className="bg-[var(--brand-deep)] text-[var(--brand-foreground)]">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold">If you are</th>
            <th scope="col" className="px-4 py-3 font-semibold">Built into every page</th>
            <th scope="col" className="px-4 py-3 font-semibold">In the display panel</th>
          </tr>
        </thead>
        <tbody>
          {WHO_IT_HELPS.map((row) => (
            <tr key={row.who} className="border-t border-[var(--border)] align-top even:bg-[var(--surface)]">
              <th scope="row" className="px-4 py-3 font-semibold">{row.who}</th>
              <td className="px-4 py-3">{row.site}</td>
              <td className="px-4 py-3">{row.panel}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const metadata: Metadata = {
  title: "Accessibility statement",
  description: "How accessible this website is, how it was tested, what is not yet right, and what to do if something does not work.",
};

/** Dates are fixed text, not computed, so the statement says when it was true. */
const PREPARED = "6 December 2026";
const NEXT_REVIEW = "before launch, then every six months";

const COMMITMENTS = [
  "Every page can be operated with a keyboard alone, and the focus indicator is visible on every control.",
  "Text contrast is at least 4.5:1, and interface components at least 3:1, in the light and dark themes and the four display-panel themes.",
  "Every chart has a plain-language summary, a table view and a CSV download, so no information exists only as a picture.",
  "Colour is never the only way a meaning is conveyed; status carries an icon and a word as well.",
  "Pages reflow at 320 pixels wide without scrolling sideways.",
  "Animation follows the operating-system setting for reduced motion, and carousels never move on their own.",
  "Images carry meaningful alternative text, or are marked decorative so screen readers skip them.",
  "Link text says where the link goes. There is no 'click here' on this site.",
  "Forms ask for no puzzles or CAPTCHAs, explain every error beside the field, and list all errors at the top.",
  "You can reach us without a voice call: email, SMS, WhatsApp, the enquiry form, or a video call with a Kenyan Sign Language interpreter.",
];

type Status = "Done" | "Planned";
const TESTING: { check: string; how: string; status: Status; date: string }[] = [
  { check: "Automated WCAG 2.2 A and AA rules", how: "axe-core on all 16 section pages at 1280 and 360 pixels, run with pnpm audit:a11y. Article and resource pages are next.", status: "Done", date: "6 Dec 2026" },
  { check: "Page structure audit", how: "Script counting link text, alt text, accessible names, headings and h1s on every page", status: "Done", date: "31 Oct 2026" },
  { check: "Keyboard-only operation", how: "Every page, every control, by hand", status: "Done", date: "5 Dec 2026" },
  { check: "Narrow screens", how: "Every page at 320, 360, 390 and 768 pixels, in browser emulation", status: "Done", date: "31 Oct 2026" },
  { check: "Screen readers", how: "NVDA and JAWS on Windows, VoiceOver on iOS and macOS, TalkBack on Android", status: "Planned", date: "Before launch" },
  { check: "400% zoom", how: "Every page at 1280 pixels wide and 400% zoom", status: "Planned", date: "Before launch" },
  { check: "Real devices", how: "A low-cost Android phone on a 3G connection, an iPhone and a tablet", status: "Planned", date: "Before launch" },
  { check: "Testing with disabled people", how: "Paid sessions with people who are blind, have low vision, are Deaf, or have physical, intellectual or psychosocial disabilities, recruited through organisations of persons with disabilities", status: "Planned", date: "Before launch" },
];

const KNOWN_ISSUES = [
  "Kenyan Sign Language videos are not yet recorded. Pages show where each one will go, with the full text beside it, until they are filmed with Deaf presenters.",
  "Kiswahili covers the site's menus and the homepage only. Other pages are in English until professional translation is done.",
  "Easy Read covers what the network is, how to join and how to get help. Other topics are not yet in Easy Read; ask and we will make them.",
  "The downloadable documents in this demonstration are samples. In the delivered site every PDF is checked for tags, reading order and alt text before it is published, and has an online version.",
  "Charts on the Impact report use shades of one colour, which are harder to tell apart. Every part is labelled with a word and a number, and every chart has a table view.",
  "WhatsApp is a third-party service with its own accessibility. If it does not work for you, use SMS or email instead.",
];

function StatusTag({ status }: { status: Status }) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-sm font-bold ${
        status === "Done" ? "bg-[var(--surface)] text-[var(--foreground)] ring-1 ring-[var(--border-strong)]" : "bg-[var(--highlight)] text-[var(--highlight-ink)]"
      }`}
    >
      {status}
    </span>
  );
}

const link = "font-semibold text-[var(--primary)] underline underline-offset-4";

/** Reads the reported page from the link in the footer, inside Suspense so the statement itself stays prerendered. */
async function ReportForm({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const { page } = await searchParams;
  return <BarrierReportForm initialPage={page?.startsWith("/") ? page.slice(0, 200) : ""} />;
}

export default function AccessibilityPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  return (
    <>
      <PageHeader
        eyebrow="Accessibility"
        title="Accessibility statement"
        lead="A network about disability inclusion is fairly judged on whether its own website is usable. This page says what we have done, what we have tested, what is not yet right, and what to do when we get it wrong."
        photo={PHOTOS.microphone}
      />

      <Longform
        parts={[
          {
            id: "status-heading",
            title: "Conformance status",
            content: (
              <>
                <p>
                  This site is built to the Web Content Accessibility Guidelines (WCAG) 2.2 at
                  Level AA, and follows Kenya&apos;s ICT accessibility standard and the UN
                  Convention on the Rights of Persons with Disabilities.
                </p>
                <p>
                  <strong className="text-[var(--foreground)]">Status: partially conformant.</strong>{" "}
                  The automated and manual checks below pass on every page. We will not claim full
                  conformance until the screen-reader testing and the testing with disabled people
                  listed below are complete, and the known issues are fixed.
                </p>
                <p>
                  Statement prepared {PREPARED}. Next review: {NEXT_REVIEW}.
                </p>
              </>
            ),
          },
          {
            id: "commitments-heading",
            title: "What that means in practice",
            content: <CheckList items={COMMITMENTS} />,
          },
          {
            id: "testing-heading",
            title: "How it is tested",
            content: (
              <>
                <p>
                  Automated tools find only part of the problem, so most of the testing is done by
                  hand and, before launch, by the people the site is for.
                </p>
                <div className="overflow-x-auto rounded-[var(--radius)] ring-1 ring-[var(--border)]" tabIndex={0} role="region" aria-label="Accessibility testing table">
                  <table className="w-full border-collapse text-left text-base">
                    <caption className="sr-only">Accessibility testing: what was checked, how, its status and date</caption>
                    <thead className="bg-[var(--brand-deep)] text-[var(--brand-foreground)]">
                      <tr>
                        <th scope="col" className="px-4 py-3 font-semibold">Check</th>
                        <th scope="col" className="px-4 py-3 font-semibold">How</th>
                        <th scope="col" className="px-4 py-3 font-semibold">Status</th>
                        <th scope="col" className="px-4 py-3 font-semibold">When</th>
                      </tr>
                    </thead>
                    <tbody>
                      {TESTING.map((row) => (
                        <tr key={row.check} className="border-b border-[var(--border)] align-top last:border-b-0 even:bg-[var(--surface)]">
                          <th scope="row" className="px-4 py-3 font-semibold text-[var(--foreground)]">{row.check}</th>
                          <td className="px-4 py-3">{row.how}</td>
                          <td className="px-4 py-3"><StatusTag status={row.status} /></td>
                          <td className="px-4 py-3 whitespace-nowrap">{row.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>
                  We do not use an accessibility overlay widget. Overlays are third-party scripts
                  that sit on top of a finished site and try to patch it as it loads; they leave the
                  underlying barriers in the markup and often conflict with the screen reader you
                  already use.
                </p>
              </>
            ),
          },
          {
            id: "known-issues-heading",
            title: "What is not yet right",
            content: (
              <>
                <p>These are the parts we know fall short, and what we are doing about each one.</p>
                <ul className="list-disc space-y-2 pl-6">
                  {KNOWN_ISSUES.map((issue) => (
                    <li key={issue}>{issue}</li>
                  ))}
                </ul>
              </>
            ),
          },
          {
            id: "panel-heading",
            title: "The display preferences panel",
            content: (
              <>
                <p>
                  The round button with the access figure, at the bottom right of every page, opens
                  our own display preferences. It is part of this site rather than a script bolted onto it, so
                  each setting changes the same design variables the pages are built from, and your
                  choices are kept in your browser.
                </p>
                <ul className="list-disc space-y-2 pl-6">
                  <li>
                    <strong>Text:</strong> text size, line spacing, letter and word spacing, a
                    readable font (Atkinson Hyperlegible), left-aligned text and shorter lines.
                  </li>
                  <li>
                    <strong>Reading:</strong> read aloud, using your device&rsquo;s own voice, with
                    the paragraph being read outlined; a reading guide or reading mask that follows
                    your pointer, or the focused item when you use the keyboard; underlined links;
                    and hiding decorative images. Images that carry information always stay.
                  </li>
                  <li>
                    <strong>Finding your way:</strong> a list of the sections on the current page
                    that moves you straight to the one you choose, highlighted headings, and a
                    link to the site map.
                  </li>
                  <li>
                    <strong>Colour:</strong> four colour themes (light, dark, cream and yellow on
                    black), increased contrast, and muted or greyscale colour. Each theme is a
                    fixed set checked against WCAG AA contrast, rather than free colour pickers
                    that could make text unreadable. Nothing on the site relies on colour alone,
                    so greyscale hides no information.
                  </li>
                  <li>
                    <strong>Other ways to read this site:</strong> Easy Read, a video call in Kenyan
                    Sign Language, Braille, audio or large print on request, and the glossary.
                  </li>
                  <li>
                    <strong>Profiles:</strong> five sets of settings turned on in one press: easier
                    reading, listen and follow, larger and clearer, calmer page, and keyboard and
                    pointer. They are named by what they do, not by a condition.
                  </li>
                  <li>
                    <strong>Focus, pointer and motion:</strong> a stronger focus outline, a large
                    cursor, larger click targets (44 by 44 pixels) and reduced motion.
                  </li>
                </ul>
                <p>
                  Read aloud is for people who do not use a screen reader but find listening
                  easier. It uses the voice already on your device, so nothing is sent anywhere.
                  The panel does not change the page&rsquo;s structure or describe images for you:
                  your own screen reader, magnifier or voice control does that better, and the site
                  is built to work with them.
                </p>
                <WhoItHelps />
                <p>
                  It is not a substitute for the site working properly without it. Everything here
                  is built to be usable with the panel untouched, and with your own browser or
                  operating-system settings, which the site also follows.
                </p>
              </>
            ),
          },
          {
            id: "formats-heading",
            title: "Other formats",
            content: (
              <p>
                Any page or document on this site is available in large print, Easy Read, a Word
                file, audio or Braille. Some pages already have an{" "}
                <Link className={link} href="/easy-read">Easy Read version</Link>. For anything else,{" "}
                <Link className={link} href="/contact?topic=format#enquiry">ask for another format</Link>{" "}
                and we reply within two working days.
              </p>
            ),
          },
          {
            id: "report-heading",
            title: "Report a problem",
            content: (
              <>
                <p>
                  Use the form below, or email{" "}
                  <a className={link} href={`mailto:${SITE.email}`}>{SITE.email}</a>, text{" "}
                  <a className={link} href={`sms:${SITE.sms.replace(/\s/g, "")}`}>{SITE.sms}</a> or{" "}
                  <a className={link} href={`https://wa.me/${SITE.whatsapp}`}>send a WhatsApp message</a>.
                  We acknowledge within two working days and give you a date for a fix.
                </p>
                <div className="rounded-[var(--radius-xl)] bg-[var(--surface)] p-6 text-base text-[var(--foreground)] sm:p-8">
                  <Suspense fallback={<BarrierReportForm />}>
                    <ReportForm searchParams={searchParams} />
                  </Suspense>
                </div>
              </>
            ),
          },
          {
            id: "escalation-heading",
            title: "If you are not happy with our reply",
            content: (
              <p>
                Tell us, and the network&apos;s steering committee will review it. If you are
                still not satisfied, you can contact the National Council for Persons with
                Disabilities.
              </p>
            ),
          },
        ]}
      />
    </>
  );
}
