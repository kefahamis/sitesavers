<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project rules — KBDN redesign demo

- Read `README.md` and `docs/CONTEXT.md` before changing anything.
- **No raw colour values in components.** Every colour, radius, shadow and duration comes from
  the token layer in `src/app/globals.css`.
- **Accessibility is not optional here.** The client is a disability-inclusion network. Before
  calling any change done: link text names its destination, every control has an accessible
  name, colour never carries meaning alone, and any new chart ships with a text summary, a
  table view and a CSV download.
- **Animate `from`, never `to` a visible state**, and wrap every timeline in
  `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`.
- Sample content stays obviously sample. Never add a real employer to the written member data.
- Alt text describes what is visible and never asserts whether a person is disabled.
