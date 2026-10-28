# KBDN website redesign — demonstration build

A working concept site for the **Kenya Business and Disability Network**, built to
accompany Masterclass Solutions Limited's technical proposal to Sightsavers Kenya.

It is a demonstration, not a deliverable: the figures and written content are invented
samples. The photography, member logos and the KBDN mark come from the network's own
current website so the redesign is judged on design rather than on stock imagery.

| | |
|---|---|
| Stack | Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · shadcn/ui · GSAP |
| Pages | Home, About, Membership, Our work, Resources, Events, News, Impact, Contact, Accessibility, Privacy |
| Target | WCAG 2.2 Level AA |
| Run | `pnpm install && pnpm dev` |

## What the current site does, and what this changes

Measured on <https://kenyabusinessdisabilitynetwork.net> on 28 October 2026, by running a
DOM audit in the browser rather than by eye:

| Finding on the current site | Count | What this build does |
|---|---|---|
| Links whose whole text is "Click here" | 9 | 0. Every link names its destination. |
| Buttons with no accessible name (carousel arrows) | 2 | 0. |
| Justified text blocks | 12 | 0. Justified text creates rivers of white space and is harder to track. |
| Accessibility **overlay** widget (Readabler) | present | None. The proposal rules overlays out; the work belongs in the markup. |
| Member logos | in a carousel | A pausable rail plus a full, static member table on the Membership page. |
| Impact figures | none published | A dashboard with four indicators, four charts, tables and CSV export. |
| Hero | a black band with no content | Mission, two actions and live figures above the fold. |
| `<title>` | "Kenya Business and Disability Network – Kenya Business and Disability Network" | Unique, templated per page. |
| Navigation | "CALENDER" | Spelling corrected; section order follows the task an employer is doing. |

Credit where it is due: the current site already has a skip link, a correct `lang`
attribute, one `<h1>` per page and no heading-level skips. Its "Become a member" button
also passes contrast at 5.38:1 — that was checked, not assumed.

## Design direction

The first pass of this homepage was rebuilt, because it had drifted into the default
shape: a purple gradient wash, a frosted-glass statistics panel, and then the same
bordered-and-shadowed card repeated in threes down the page. That is decoration standing in
for hierarchy.

What it does instead:

- **Flat brand colour.** The network's deep purple is strong enough on its own. No gradient
  wash, no glassmorphism, no glow.
- **Photographs bleed to the edge**, at the size a photograph deserves, rather than sitting
  as a rounded thumbnail inside a box.
- **Hairlines and space instead of cards.** The three ways into the site are a numbered
  index; events and resources are rules-separated listings, like a library index. Cards are
  used where a card is the right object — on the dashboard, where each figure really is a
  discrete tile.
- **Figures are set as data**: large numerals on a rule with small-caps labels, not four
  little boxes.
- **One action per view.** The primary action is gold and solid; the secondary is an
  underlined text link, so two buttons never compete.
- **Preferences are not navigation.** Theme and language sit in a slim utility strip above
  the masthead, which leaves the primary bar as sections plus a single action.

## Information architecture

The order of the navigation is the order an employer meets the network in:

**About** (who this is) → **Membership** (how to join) → **Our work** (what it does) →
**Resources** (what you get) → **Events** (where to meet it) → **News** (what it is saying)
→ **Impact** (what it has achieved). Contact closes every page instead of competing for a
navigation slot.

Three journeys were designed explicitly:

- *An employer who has never heard of KBDN* — hero → route card → Membership → application form.
- *An employer who needs a tool today* — hero → Resources, filtered by type, topic, audience and year.
- *A funder or partner checking the claims* — hero figures → Impact dashboard → learning briefs.

## Accessibility, and how it was verified

Design decisions, not a checklist bolted on at the end:

- **Design tokens only.** Every colour, radius, shadow and duration lives in
  `src/app/globals.css`. No component carries a raw hex value.
- **Contrast was computed.** Body text 18.3:1, muted text 7.2:1, white on brand purple
  17.7:1, gold text 6.3:1, form-control borders 5.3:1. Dark mode is a separately chosen set
  of values, not an inversion, and runs at 9:1 or better.
- **Charts are never only pictures.** Every chart has a visible plain-language summary, a
  "View as table" toggle rendering a real `<table>`, and a CSV download. The SVG itself is
  `aria-hidden`, because the text alternative beside it is better than a narrated shape.
- **Chart colours were validated, not eyeballed** — worst adjacent pair ΔE 9.2 (deutan) and
  24.0 (normal vision) in light mode, 9.4 and 20.9 in dark. The second series in the grouped
  bar chart also carries a diagonal texture, so it survives greyscale printing.
- **Colour never carries meaning alone.** Indicator movement shows an arrow, a word and a
  number.
- **Forms** have visible labels, hint text, validation on blur and on submit, inline errors,
  an error summary that takes focus, and a submit button disabled only while submitting.
- **Motion** is built with `gsap.matchMedia`, so under `prefers-reduced-motion` no timeline
  is created at all. Every animation is a `gsap.from()`, which means that without JavaScript
  the content is simply there — nothing is hidden by CSS waiting to be revealed.
- **One focus style**, 3px and offset, on everything focusable.
- **Language switching** updates `document.documentElement.lang`, so a screen reader changes
  pronunciation with it.
- **A display preferences panel** sits on the right edge of every page: text size, increased
  contrast, reduced motion, underlined links and theme. It is first-party and drives the same
  tokens as the rest of the site — the settings are written to `data-*` attributes on `<html>`
  and read by CSS, and applied before first paint so nothing flashes. It is explicitly **not**
  an overlay: no third-party script, no runtime ARIA rewriting, and the site is built to be
  usable with the panel untouched. "Reduce motion" is honoured by the GSAP components too, so a
  visitor who cannot change an OS setting still gets the quiet version.

Audited across all 11 pages with a DOM script: **0** vague link texts, **0** images missing
`alt`, **0** buttons without an accessible name, **0** heading-level skips, **11/11** pages
with exactly one `<h1>`. The one "unlabelled input" the audit reports is Radix's
`aria-hidden`, `tabindex="-1"` proxy input behind the checkbox — not a real control.

Not verified in this session: screen-reader passes (NVDA/VoiceOver/TalkBack), 400% zoom, and
mobile viewport emulation. Responsive behaviour is built on Tailwind breakpoints and reviewed
in code, not measured on a device.

## Project structure

```
src/
  app/            one folder per page, plus globals.css (the token layer)
  components/
    charts/       accessible SVG chart primitives + the figure shell
    motion/       GSAP reveal, count-up and logo rail
    site/         header, footer, locale provider, theme and language switchers
    ui/           shadcn/ui primitives — the only place raw styling is decided
  data/           sample content, indicators and the media manifest
  features/       home, impact, membership, resources
  lib/            site config and the translation dictionary
public/
  brand/ members/ photos/   assets from the network's current site
```

Charts are hand-built SVG rather than a charting library: it avoids a dependency, and it is
the only way to get the table view, CSV export and texture encoding behaving exactly as the
proposal describes.

## Asset provenance

`public/brand`, `public/members` and `public/photos` were downloaded from
kenyabusinessdisabilitynetwork.net on 28 October 2026. They are the client's own assets,
used here to show the client their own content in a new design. Replace or clear them before
this is shown to anyone else.

Alt text describes what is visible in each photograph. It does not state or imply whether
anyone pictured is disabled.

## Commands

| Task | Command |
|---|---|
| Install | `pnpm install` |
| Dev | `pnpm dev` |
| Build | `pnpm build` |
| Lint | `pnpm lint` |

## Known limitations

- Content is sample data in TypeScript files. The delivered site puts these in WordPress
  content types; nothing here is a CMS.
- The Kiswahili strings are a working draft for demonstration and would go to a professional
  translator. Only the chrome and the homepage are translated; article content is a CMS job.
- Resource downloads and event registration are inert.
- `tsconfig.json` uses `strict: true` but not `noUncheckedIndexedAccess`, which the house
  standard asks for. Turning it on is a follow-up, not a rewrite.
