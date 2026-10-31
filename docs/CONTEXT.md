# CONTEXT — KBDN website redesign demo
_Last updated: 2026-10-28_

## Current goal
A demonstration site for the KBDN redesign proposal: accessible by construction, built on the
network's own brand and assets, with a working performance and learning dashboard.

## Status at a glance
| Area | State | Notes |
|---|---|---|
| Design tokens and theming | done | light + dark, contrast computed |
| Site chrome | done | header, footer, skip link, theme + language switchers |
| Pages (11) | done | all static, all build clean |
| Impact report | done | rebuilt from the mockup and the dashboard brief: 6 indicators, 18 charts, filters on every chart, per-chart table view, CSV; not yet CMS-managed |
| Membership form | done | inline + summary validation, no identity fields |
| Motion (GSAP) | done | reduced-motion safe, `from`-only animations |
| Display preferences panel | done | text size, contrast, motion, underlines, theme |
| Kiswahili | draft | chrome + homepage; needs a professional translator |
| Screen-reader testing | not started | NVDA / VoiceOver / TalkBack |
| Mobile device testing | partial | all 11 pages audited at 320, 360, 390 and 768px in emulation (2026-10-31); no real device yet |

## Decisions
- The floating control is a first-party preferences panel, not an accessibility overlay. It
  writes `data-*` attributes on `<html>` that the token layer reads, so a preference changes
  the real design rather than patching the page at runtime.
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

## Next
1. Screen-reader pass and a 400% zoom pass.
2. Real mobile testing at 360px on a device (emulation passed on every page).
3. Replace draft Kiswahili with translated copy.
4. Enable `noUncheckedIndexedAccess` and fix the fallout.

## How to run
`pnpm install && pnpm dev` — http://localhost:3000
