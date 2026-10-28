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
| Impact dashboard | done | 4 indicators, 4 charts, filter, table view, CSV |
| Membership form | done | inline + summary validation, no identity fields |
| Motion (GSAP) | done | reduced-motion safe, `from`-only animations |
| Display preferences panel | done | text size, contrast, motion, underlines, theme |
| Kiswahili | draft | chrome + homepage; needs a professional translator |
| Screen-reader testing | not started | NVDA / VoiceOver / TalkBack |
| Mobile device testing | not started | breakpoints reviewed in code only |

## Decisions
- The floating control is a first-party preferences panel, not an accessibility overlay. It
  writes `data-*` attributes on `<html>` that the token layer reads, so a preference changes
  the real design rather than patching the page at runtime.
- Homepage rebuilt from a card-grid layout to an editorial one after review: flat brand
  colour, edge-bleed photography, hairline-separated listings. The first version matched the
  anti-slop list in the house standard almost line for line.
- Theme and language moved out of the primary navigation into a utility strip; they are
  settings, not sections.
- Browser-held state (theme, locale) is read with `useSyncExternalStore` rather than an
  effect that sets state, which also satisfies `react-hooks/set-state-in-effect`.
- Hand-built SVG charts rather than a charting library, to get the table view, CSV export and
  texture encoding exactly as the proposal describes, with no new dependency.
- Chart series use the validated default categorical palette; KBDN purple and gold stay on the
  chrome, so brand colour never doubles as data colour.
- Animations use `gsap.from` only, so content is visible without JavaScript.
- Member organisations in the written sample content are invented; the logos and photographs
  are the network's real assets. A demo must not imply a real employer endorsed it.

## Next
1. Screen-reader pass and a 400% zoom pass.
2. Real mobile testing at 360px.
3. Replace draft Kiswahili with translated copy.
4. Enable `noUncheckedIndexedAccess` and fix the fallout.

## How to run
`pnpm install && pnpm dev` — http://localhost:3000
