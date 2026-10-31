# KBDN website redesign — demonstration build

A working concept site for the **Kenya Business and Disability Network**, built to
accompany Masterclass Solutions Limited's technical proposal to Sightsavers Kenya.

It is a demonstration, not a deliverable: the figures and written content are invented
samples. The photography, member logos and the KBDN mark come from the network's own
current website so the redesign is judged on design rather than on stock imagery.

| | |
|---|---|
| Stack | Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · shadcn/ui · GSAP · Quicksand + Urbanist |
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
| Impact figures | none published | A report with six headline indicators, nine charts, tables and CSV export. |
| Hero | a black band with no content | Mission, two actions and live figures above the fold. |
| `<title>` | "Kenya Business and Disability Network – Kenya Business and Disability Network" | Unique, templated per page. |
| Navigation | "CALENDER" | Spelling corrected; section order follows the task an employer is doing. |

Credit where it is due: the current site already has a skip link, a correct `lang`
attribute, one `<h1>` per page and no heading-level skips. Its "Become a member" button
also passes contrast at 5.38:1 — that was checked, not assumed.

## Design direction

The homepage, header and footer mirror the Donatix "Home Two" template section for section
(captured on 28 October 2026 and measured from the template's own stylesheet). Only the
layout was taken. Colour and type are the KBDN token layer: the template's orange maps to
the logo's crimson (`--highlight`), its dark green to indigo-900 (`--brand-deep`), its
secondary green to indigo-700 and its beige band to the lavender-mist surface. Its 20/30/50px radii, 1140/1320px stepped container and
pill buttons were added as tokens (`--radius-xl/2xl/3xl`, `--container-page[-wide]`, the
`pill` button sizes), so no component carries a raw value.

| Template section | KBDN section |
|---|---|
| Top info bar | Email, address, demo notice, language, theme |
| Hero slider with tab and dots | Three-slide hero (mission, membership, evidence) |
| Three feature cards | Become a member · member count · use a toolkit |
| About with collage and badge | About the network, events figure as the badge |
| Services carousel | The four programmes |
| Watch-now circles + donation card | Pledge to practice: commitments with a reported outcome |
| Zig-zag work process | How membership works |
| Testimonial | Three sample member quotes in `TestimonialSlider` (`src/components/ui`): avatar on a glowing arc, quote, name–role pills as a tablist |
| Volunteer grid | Network leadership (from a separate design mockup): arched portraits, the chair's card on indigo, office and portfolio per leader |
| Popular causes carousel | Featured resources |
| Why choose us, tabs | Why employers join (a real tablist) |
| Counter row, events, blog, brands | Headline indicators, events, news, member logo rail |
| Dark footer with newsletter | Brand footer with a validated, demo-only newsletter form |

**Typefaces.** Headings (h1–h4 and the `font-title` utility) use Quicksand; everything else —
body copy, figures, taglines, buttons and labels (`font-sans` and `font-display`) — uses
Urbanist. Both load through `next/font/google` as variable fonts under the Open Font Licence
(Quicksand 300–700, Urbanist 100–900). Headings ask for 600–800; requests above 700 use
Quicksand's heaviest cut.

**Pattern.** The dotted background is a subtle halftone sunburst (`HalftoneBurst`): rose at
the core fading to blush, with lavender dots between the rings, at 25% strength
(`--halftone-opacity`). The dot layout is
generated once by `scripts/generate-halftone.py` into `public/patterns/` as SVG masks; the
colours come from `--halftone-*` tokens, so dark mode steps down into the darker crimsons.

The inner pages use the same language through shared pieces in
`src/components/site/page-shell.tsx`: a photo **page header** with the brand scrim, centred
title and a Home / Page breadcrumb (the template's inner-page banner); 120px **sections**
alternating with the tinted surface; **section headings** with the ruled tagline;
`ContentCard`, `IconTile` and `CardTitle` for the 30px card family; and `CtaPanel` for the
deep-brand call to action. Statements and policies use `Longform` (an "On this page" index
beside the text). Events and news are photo cards, resources keep the type-tile card from the
homepage, and every action is a pill button.

Every section and its key parts carry a descriptive, BEM-style hook class next to the Tailwind
utilities: `home-<section>` for the block and `home-<section>__<part>` for its pieces
(`home-pledge__card`, `home-voices__thumb`), `site-header`/`site-footer`/`site-utility` for
the chrome, and `section-title`/`carousel` for shared parts. The hooks carry no styles of
their own; they name the structure for anyone reading the DOM, writing tests or adding
analytics, and are kept in step with the component when it changes.

Where the template and the accessibility rules disagree, the rules win:

- **Carousels never move on their own.** They are native scroll-snap tracks with named
  previous/next buttons and page dots; every slide stays in the tab order.
- **No inert controls.** The template's search, cart, social, video play and "+" buttons are
  left out because there is nothing behind them.
- **Quotes are labelled as invented**, and their avatars are monograms, not photographs of
  people who did not say them. The testimonial slider is adapted from a 21st.dev component:
  it does not auto-rotate, uses Radix Tabs and GSAP instead of adding `@headlessui/react`,
  and takes its colours from the token layer.
- **Leadership shows network roles only.** The current site lists each leader's employer; the
  project rules forbid real employers in written data, so those are omitted.
- The template's script font (Caveat) is not used; taglines use the KBDN display face.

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
- **Colour comes from the logo.** `globals.css` holds the palette extracted from the KBDN
  logo (indigo 100–900, crimson 100–900, lavender, soft blue, pale lavender, off-white) and
  maps roles onto it: indigo for brand fields, buttons and links; crimson as the single
  action and accent colour; blush crimson for accents on indigo; lavender and soft blue for
  decoration only, since they sit under 3:1 on the page.
- **Contrast was computed.** Body text 15.3:1, muted text 7.0:1, white on primary 11.0:1,
  white on the crimson action colour 5.1:1, crimson accent text 6.9:1, blush on indigo
  7.7:1, form-control borders 4.5:1. Dark mode is a separately chosen set of values, not an
  inversion, and its text runs at 8:1 or better.
- **Charts are never only pictures.** Every chart has a visible plain-language summary, a
  "View as table" toggle rendering a real `<table>`, and a CSV download. The SVG itself is
  `aria-hidden`, because the text alternative beside it is better than a narrated shape.
- **Chart colours were validated, not eyeballed** — worst adjacent pair ΔE 9.2 (deutan) and
  24.0 (normal vision) in light mode, 9.4 and 20.9 in dark. The second series in the grouped
  bar chart also carries a diagonal texture, so it survives greyscale printing.
- **The Impact report is the exception to that palette.** Following its design mockup, it charts
  in the logo's indigo ramp (`--data-*`), which is not ΔE-validated like the series above. Every
  chart therefore labels each part with a word and a value, and has a table view and a CSV.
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
  brand/ members/ photos/ team/   assets from the network's current site
```

Charts are hand-built SVG rather than a charting library: it avoids a dependency, and it is
the only way to get the table view, CSV export and texture encoding behaving exactly as the
proposal describes.

## Asset provenance

`public/brand`, `public/members` and `public/photos` were downloaded from
kenyabusinessdisabilitynetwork.net on 28 October 2026. Photographs are the site's full-size
`-scaled` masters (2560px) from its media library, resized to 2400px and recompressed to
about 400 KB each. They are the client's own assets,
used here to show the client their own content in a new design. Replace or clear them before
this is shown to anyone else.

`public/photos/impact-story.jpg` is the exception: it came with the Impact report design mockup,
not the network's site. Its source and licence are unconfirmed, so clear it before wider use.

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
