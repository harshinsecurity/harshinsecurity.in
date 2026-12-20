# harshinsecurity.in

Astro 6 static site (Tailwind 4) for Harsh Kumar's portfolio and blog. `npm run build` outputs `dist/`.

## Design: "Disclosure record" (Dec 2026)
- Styles live in `src/styles/record.css` (home under `.home`; `.site-header`, `.site-footer`, `.rec-btn` are site-wide). Blog index, tag pages and posts use `src/styles/journal.css` (scoped under `.journal`): year ledger rows, one reading column, ink code blocks with copy buttons, sticky table of contents. `global.css` only keeps Tailwind tokens.
- One motif: the redaction bar. Hero lines start under ink bars that lift (pure CSS), a DISCLOSED stamp lands on the record card, section headings un-redact when they enter view, rows and buttons fill with ink on hover.
- Hero text is painted at load (bars sit on top of it), so LCP is not delayed. Never start primary copy at opacity 0.
- Scroll reveals only apply when `html.js` is set (added inline in `BaseLayout`), so no-JS visitors see everything. Every motion has a `prefers-reduced-motion` still state.
- Hover motion is gated to `(hover: hover) and (pointer: fine)`. Easing: `--ease-out` for entrances, `--ease-inout` for bars.
- Fonts: IBM Plex Sans, Sans Condensed (display) and Mono, self-hosted via @fontsource (latin subset) and imported in `BaseLayout`; the hero display and body weights are preloaded. No Google Fonts request.

## Content
- Homepage order: hero + record card, What I work on (AI agent security first), Recognition, Credited disclosures, Writing by series (dark band), Tools, Where I've worked.
- Disclosures: `src/data/disclosures.ts` (status published / pending / reported; `advisoryRecord` points to github.com/harshinsecurity/security-advisories, keep its totals in sync). Series grouping: `src/utils/collections.ts` (shelves, blurbs). Home motion: `src/scripts/home.ts` (reveal, CVE id decrypt on hover, series cover peek), shipped as a file so the CSP needs no new hash.
- Header tucks away on scroll down (Header.astro script); footer has a "Now" line.
- Hall of Fame: `src/data/hallOfFame.ts`. Tools: `src/data/projects.ts` (first entry is shown large). Posts: `src/content/blog/*.mdx`; the homepage reads series names from frontmatter.
- Old Next.js blog URLs (`/blog/posts/...`) redirect via `netlify.toml` (live host), `vercel.json` and `astro.config.mjs` `redirects`. Keep all three in sync when adding posts with legacy links.

## Blog authoring
- Editor: Sveltia CMS self-hosted at `public/admin/` (pinned 5.12.0, `cms/` holds the npm dist JS). Config `public/admin/config.yml`; its fields must match `src/content.config.ts`. Media goes to `public/images/blog/`.
- Sign-in: "Sign In with GitHub" uses our own Vercel functions `api/auth.js` (redirect to GitHub with a state cookie, scope `public_repo`) and `api/callback.js` (code-for-token swap, then the Decap/Sveltia `authorization:github:success:` postMessage to this origin only). They need `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` env vars on the Vercel project (GitHub OAuth app, callback `https://harshinsecurity.in/api/callback`). The token sign-in stays as a fallback.
- `src/content/blog/_TEMPLATE.md` is the copy-me template; files starting with `_` are ignored by the content loader.
- README.md is the plain-language writing guide for Harsh. Keep it in sync with the schema.

## Security headers
- `vercel.json` sets HSTS, nosniff, Referrer-Policy and Permissions-Policy everywhere; CSP, X-Frame-Options and COOP `same-origin` on every page except `/admin` (the editor needs unpkg and the GitHub API) and `/api/` (functions set their own CSP). `/admin` gets COOP `same-origin-allow-popups` so the GitHub sign-in popup can report back.
- CSP `script-src` is `'self'` plus one hash: the inline `document.documentElement.classList.add("js")` in `BaseLayout`. If you change that line, update the hash. All other scripts ship as files (`vite.build.assetsInlineLimit: 0`), so never add another `is:inline` script without hashing it.
- `style-src` allows `'unsafe-inline'` because Shiki colours code tokens with style attributes.

## Discovery files
- `public/.well-known/security.txt` (RFC 9116) points to hi@harshinsecurity.in. Bump `Expires` before 2027-12-31.
- `astro.config.mjs` reads post frontmatter with js-yaml: sitemap `lastmod` = `updatedDate` or `pubDate`; legacy `/blog/posts` and `/blog/categories` URLs and tag pages with fewer than 2 posts are left out of the sitemap. Those tag pages and the 404 render `noindex, follow` (BaseLayout `noindex` prop) instead of a canonical.

## Images
- `src/utils/images.mjs`: Cloudinary URLs (old posts) get `f_auto,q_auto,c_limit,w_N` transforms and a srcset; social cards use a 1200x630 `c_fill` crop. Local images pass through untouched.
- `src/utils/rehype-images.mjs` (markdown rehype plugin): body images get `loading=lazy`, `decoding=async`, Cloudinary srcset, and real width/height for files in `public/images/` (read with sharp).
- Post covers are framed at 1200:630 with `object-fit: cover`, so a square cover cannot shift the page.
