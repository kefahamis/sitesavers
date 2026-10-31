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
| Impact report | done | rebuilt from the Impact and Learning mockup: 6 indicators, 9 charts, filters, search, table view, CSV |
| Membership form | done | inline + summary validation, no identity fields |
| Motion (GSAP) | done | reduced-motion safe, `from`-only animations |
| Display preferences panel | done | text size, contrast, motion, underlines, theme |
| Kiswahili | draft | chrome + homepage; needs a professional translator |
| Screen-reader testing | not started | NVDA / VoiceOver / TalkBack |
| Mobile device testing | partial | homepage checked at 425px in Firefox responsive mode; no real device yet |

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
  them became working ones (Region is dropped, as there is no county data), every chart gets a
  summary, table and CSV, and dead links point to real pages. It charts in indigo, not the
  validated series palette, as the mockup asks.
- Open: the report's sample figures (428 members) differ from the homepage's (86, from
  `src/data/indicators.ts`), and its monthly charts run January to August 2026 under a
  "Financial year 2025/26" label.
- Animations use `gsap.from` only, so content is visible without JavaScript.
- Member organisations in the written sample content are invented; the logos and photographs
  are the network's real assets. A demo must not imply a real employer endorsed it.

## Next
1. Screen-reader pass and a 400% zoom pass.
2. Real mobile testing at 360px on a device (homepage passed at 425px in responsive mode).
3. Replace draft Kiswahili with translated copy.
4. Enable `noUncheckedIndexedAccess` and fix the fallout.

## How to run
`pnpm install && pnpm dev` — http://localhost:3000
