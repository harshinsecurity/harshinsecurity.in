# harshinsecurity.in

Astro 6 static site (Tailwind 4) for Harsh Kumar's portfolio and blog. `npm run build` outputs `dist/`.

## Design: "Disclosure record" (Dec 2026)
- Styles live in `src/styles/record.css` (home under `.home`; `.site-header`, `.site-footer`, `.rec-btn` are site-wide). `global.css` keeps the Tailwind tokens the blog pages use.
- One motif: the redaction bar. Hero lines start under ink bars that lift (pure CSS), a DISCLOSED stamp lands on the record card, section headings un-redact when they enter view, rows and buttons fill with ink on hover.
- Hero text is painted at load (bars sit on top of it), so LCP is not delayed. Never start primary copy at opacity 0.
- Scroll reveals only apply when `html.js` is set (added inline in `BaseLayout`), so no-JS visitors see everything. Every motion has a `prefers-reduced-motion` still state.
- Hover motion is gated to `(hover: hover) and (pointer: fine)`. Easing: `--ease-out` for entrances, `--ease-inout` for bars.
- Fonts: IBM Plex Sans, Sans Condensed (display) and Mono from Google Fonts.

## Content
- Hall of Fame: `src/data/hallOfFame.ts`. Tools: `src/data/projects.ts` (first entry is shown large). Posts: `src/content/blog/*.mdx`; the homepage reads series names from frontmatter.
- Old Next.js blog URLs (`/blog/posts/...`) redirect via `netlify.toml` (live host), `vercel.json` and `astro.config.mjs` `redirects`. Keep all three in sync when adding posts with legacy links.
