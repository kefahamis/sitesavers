# CONTEXT — KBDN website redesign demo
_Last updated: 2026-12-06_

## Current goal
A demonstration site for the KBDN redesign proposal: accessible by construction, built on the
network's own brand and assets, with a working performance and learning dashboard.

## Status at a glance
| Area | State | Notes |
|---|---|---|
| Design tokens and theming | done | light + dark, contrast computed |
| Site chrome | done | header, footer, skip link, theme + language switchers |
| Pages (17 + article and resource detail pages) | done | Easy Read, Partners, Opportunities, Self-assessment, Glossary and detail pages added 2026-12-06 |
| Impact report | done | rebuilt from the mockup and the dashboard brief: 6 indicators, 18 charts, filters on every chart, per-chart table view, CSV; not yet CMS-managed |
| Membership form | done | inline + summary validation, no identity fields, honeypot |
| Contact, barrier report, event registration forms | done | shared form kit; reply channel choice incl. SMS, WhatsApp, KSL video call; no CAPTCHA |
| KSL videos | placeholder | `SignLanguageSummary` ready for a recording + captions; needs filming with Deaf presenters |
| Easy Read | partial | about, how to join, how to get help; pictures to be tested with users |
| Automated a11y (axe-core) | done for 16 section pages | `pnpm audit:a11y`; detail pages still to run |
| Motion (GSAP) | done | reduced-motion safe, `from`-only animations |
| Display preferences panel | done | text (size, line/letter spacing, readable font, left-align, short lines), reading (guide/mask, underlines, hide decorative images), orientation (jump to section, highlight headings, site map), colour (light/dark/cream/yellow-on-black, contrast, saturation), focus outline, large cursor, 44px targets, motion |
| Kiswahili | draft | chrome + homepage; needs a professional translator |
| Screen-reader testing | not started | NVDA / VoiceOver / TalkBack |
| Mobile device testing | partial | all 11 pages audited at 320, 360, 390 and 768px in emulation (2026-10-31); no real device yet |

## Decisions
- The floating control is a first-party preferences panel, not an accessibility overlay. It
  writes `data-*` attributes on `<html>` that the token layer reads, so a preference changes
  the real design rather than patching the page at runtime.
- The panel's wider feature set (2026-12-05) was chosen against Readabler's visitor-facing list,
  keeping only presentation preferences. Readabler is Envato-licensed, so no code or assets were
  taken. Left out on purpose: disability "profiles", text-to-speech, voice navigation, virtual
  keyboard, AI alt text and automatic fixes, because they duplicate or fight the visitor's own
  assistive technology and are what makes a widget an overlay. Every preference key is written
  to `<html>` from `DEFAULT_PREFS` in `src/lib/a11y-prefs.ts`, by the store and by the pre-paint
  script alike.
- Reversed on 2026-12-06, at the client's request that every disability group be served:
  profiles (named by what they do, never by condition) and read aloud are now in. Read aloud
  uses the browser's own speech (`src/lib/speech.ts`, player in `read-aloud.tsx`), sends
  nothing to a third party, never starts on its own, and tells screen-reader users to keep
  their own reader. Voice navigation, virtual keyboard, AI alt text and automatic fixes stay
  out. Speech was checked for layout and controls only: headless Chrome has no voices, so it
  still needs listening to in Chrome, Edge, Firefox and Safari.
- The Impact page opens with "Ways to read this report" (listen, plain words, KSL, tables,
  Braille/audio/large print, definitions) and an Easy Read + KSL summary after "At a glance".
  The accessibility statement has a "Who each feature helps" table by need.
- WCAG 2.2 AA pass on the panel and site (2026-12-05). The panel is not a conformance
  requirement; it carries user-chosen presentation that AA cannot impose on everyone, much of it
  from AAA 1.4.8 (colours, line width, spacing) and 2.5.5 (44px targets). Colour themes are fixed,
  contrast-checked palettes, never free pickers. Fixed while auditing: the logo rail had no pause
  control for touch users (2.2.2; it now has a Pause button that hover and focus never override),
  and there was no second way to find pages (2.4.5; `/site-map`, linked from the footer and the
  panel). The panel takes focus on open and closes when focus leaves it, so it cannot obscure
  the focused element (2.4.11).
- Homepage, header and footer mirror the Donatix "Home Two" template (2026-10-28), keeping
  KBDN colour and type. Carousels are kept but never auto-advance; inert controls and the
  script font are dropped; leadership shows network roles without employers. See README
  "Design direction".
- Carousel tracks must stay `position: relative`: off-screen `sr-only` spans otherwise escape
  the track's clipping and make the whole page scroll sideways.
- Card and hero photographs that do not depict the item beside them carry empty alt text.
- Theme and language moved out of the primary navigation into a utility strip; they are
  settings, not sections.
- Browser-held state (theme, locale) is read with `useSyncExternalStore` rather than an
  effect that sets state, which also satisfies `react-hooks/set-state-in-effect`.
- Hand-built SVG charts rather than a charting library, to get the table view, CSV export and
  texture encoding exactly as the proposal describes, with no new dependency.
- Chart series use the validated default categorical palette; the logo's indigo and crimson
  stay on the chrome, so brand colour never doubles as data colour.
- Colour palette taken from the KBDN logo (2026-10-29). The old "gold" tokens are renamed
  `--highlight*` (crimson); `--highlight-on-brand` (blush) is for text on indigo fields, and
  `--decor-*` (soft blue, lavender, rose) are decoration only.
- The Impact page follows the Impact and Learning mockup (2026-10-31) inside the normal site
  chrome. Where the mockup and the rules disagree, the rules win: filters that had nothing behind
  them became working ones, every chart gets a
  summary, table and CSV, and dead links point to real pages. It charts in indigo, not the
  validated series palette, as the mockup asks.
- Report charts are line graphs and bar graphs with axes; the mockup's two-axis members chart
  became two charts, because one scale per chart is easier to read accurately.
- The report's Dashboard section holds the brief's trends and breakdowns, then the report-use
  charts. Sample filtering scales each total by the group's share of members, so filtered figures
  are illustrative. Region groupings and inclusion categories are indicative, to agree with KBDN.
- The report-use charts are invented. The site runs no tracking: real analytics waits for an approved tool and the consent banner the
  privacy page promises.
- The sample financial year runs July 2025 to June 2026, an assumption until KBDN confirms it.
- Open: the report's sample figures (428 members) differ from the homepage's (86, from
  `src/data/indicators.ts`). The final indicator set is agreed with KBDN and Sightsavers at
  inception. The dashboard figures still live in code, not WordPress.
- Animations use `gsap.from` only, so content is visible without JavaScript.
- Member organisations in the written sample content are invented; the logos and photographs
  are the network's real assets. A demo must not imply a real employer endorsed it.

- Hero hierarchy (2026-12-06): home hero title capped at 4.5rem and 14ch so the lead and both
  actions sit above the fold at 1280x800; the inclusion ring is off the home hero (it sat on a
  face). Inner page headers read breadcrumb (small, top) > eyebrow > title > lead, so visual
  order matches reading order; the ring there is smaller and fainter.
- Gap closure (2026-12-06). The accessibility statement now says "partially conformant" and
  lists testing as Done or Planned, so it never claims testing that has not happened. Keep it
  in step: when a planned test is done, update the TESTING table in
  `src/app/accessibility/page.tsx`.
- Server pages must not import values from `"use client"` modules: on the server they are
  client references, not data. Shared lists live in plain modules (`features/contact/topics.ts`).
- With Cache Components on, `searchParams` is read inside `<Suspense>` with the un-prefilled
  form as the fallback, and form timers start on first focus rather than `Date.now()` at render.
- The axe script drives an installed Chrome over the DevTools protocol and loads axe-core from
  node_modules, so it adds no dependency.
- Next.js 16.4.3 has a published security advisory; `next build` stops after prerendering
  until it is upgraded. Upgrade before any deployment.

- Display preferences panel restyled (2026-12-06) after a reference tool layout: universal
  access figure on a round trigger (bottom right, with back-to-top stacked above it; bottom left covered the home CTA), solid brand header,
  language select, "Adjust settings" / "Profiles" tabs, two-column tile grid with a tick and
  level bars, full-width Reset, report and statement links. Levels step on each press and are
  announced. Profiles are named by what they do (Easier reading, Larger and clearer, Calmer
  page, Keyboard and pointer), never by condition. No keyboard shortcut: Ctrl+U and similar
  clash with browsers and screen readers. Custom glyphs in `components/site/a11y-icons.tsx`.

- Site search (2026-12-07). A Search button in the header opens a field under the header bar
  and moves focus into it; Escape closes it and returns focus. It submits a GET form to
  `/search?q=`, so it works before JavaScript loads and a results page can be shared. The index
  (`src/lib/search-index.ts`) is built from the same data modules the pages render: pages, resources,
  news, events, case studies, opportunities, partners, glossary terms and the impact report's
  sections, so new content is searchable without a second list. Matching (`src/lib/search-match.ts`,
  shared with the report's own search) takes prefixes, one typo or swapped letters, and everyday
  words such as PWD, jobs and KSL. When nothing matches every word, the closest matches are shown and
  the status says so. Results are a link list with the content type as text, and the count is in a
  status region. `/search` is in the site map and the axe route list.

## Next
1. Upgrade Next.js past the security advisory.
2. Run `pnpm audit:a11y` on the article and resource detail pages.
3. Screen-reader pass and a 400% zoom pass.
4. Real mobile testing at 360px on a device (emulation passed on every page).
5. Film the KSL summaries with Deaf presenters; test Easy Read pictures with users.
6. Usability testing with persons with disabilities, recruited through OPDs.
7. Replace draft Kiswahili with translated copy.
8. Enable `noUncheckedIndexedAccess` and fix the fallout.

## How to run
`pnpm install && pnpm dev` — http://localhost:3000
