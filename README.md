# caberobertson.github.io

Personal engineering portfolio of **Cabe Robertson**, Electrical Engineering student at New Mexico State University (Communications & Signal Processing), Chair of the IEEE NMSU Student Chapter.

**Live site:** https://caberobertson.github.io

Built with [Astro](https://astro.build) and deployed to GitHub Pages as static HTML. No client-side framework; the only JavaScript shipped is one small progressive-enhancement bundle.

## Requirements

Node 22 (Node 20.3+ also works).

```bash
npm install
npm run dev        # local dev server
npm run build      # static output to dist/
npm run preview    # serve the built output
npm run ci         # build + validate HTML + smoke test (what CI runs)
```

## Layout

```
src/
  layouts/BaseLayout.astro     page shell: head, fonts, nav, footer, scripts
  components/
    SiteNav.astro              nav; active state resolved at build time
    SiteFooter.astro
  pages/                       one .astro per route, flat URLs (see below)
  scripts/site.js              theme, mobile nav, palette, photo strip, contents
  styles/
    tokens.css                 design tokens (colour, type, spacing, motion)
    global.css                 site-wide component styles
    docs.css                   write-up pages: contents list, steps, figures
public/                        copied verbatim into dist/: resume PDF, photos,
                               plots, CSV templates, and the standalone
                               caption-app / finger-piano / hotdog-dimension
                               pages (self-contained, own CSS)
tests/smoke.js                 DOM smoke test, runs against dist/
```

### URL shape

`astro.config.mjs` sets `build.format: 'file'`, so routes keep the flat `.html`
form the hand-written site used (`/experience.html`, `/crashguard.html`) rather
than Astro's default directory form (`/experience/`). Existing links, anything
already shared, and the site reference printed on the resume all keep working.
The site root canonicalises to `/`, not `/index.html`.

## Design system

Tokens live in `src/styles/tokens.css` and are the single source of truth. The
colours come from `public/photo4.jpg`: the maroon of the shirt, the gold and blue of
the chapter sashes. Light is the base; `[data-theme='dark']` overrides it.

| Token | Light | Dark | Role |
|---|---|---|---|
| `--bg` | `#f5f5f8` | `#1e1c22` | page ground, which the photos fade into |
| `--accent` | `#7d1f37` | `#f3a7b5` | links, active nav, headline numbers |
| `--band` | `#5b1f2d` | `#5b1f2d` | hero and footer band |
| `--gold` | `#f0bd2a` | `#f0bd2a` | award badge and the primary button on the band |
| `--accent-2` | `#2343a8` | `#a9bcff` | second colour in diagrams |

Two open source typefaces (both OFL), self-hosted via `@fontsource-variable`
and never hotlinked: **National Park** for headings, names and buttons, and
**Source Sans 3** for everything else. Code uses the system monospace.

### Blended photos

`public/hero-award-*` (home), `cabe-headset-*` (contact), `neuropawn-poster-*`
(NeuroPawn write-up) and `resume-workshop-*` (experience) are single images with transparency: the subject is sharp and solid, the room behind is
blurred and part transparent, and every edge fades to nothing. They sit on
either theme without a visible frame. On home and contact the bottom few percent is a fade
onto the maroon band, which the CSS overlaps with a negative margin.

## Features

- Resume Tailor (`/resume-tailor.html`, noindex): a job posting plus a resume in, one-page LaTeX resume out. No API key: the page builds a prompt to run in any Claude chat and reads the pasted reply into a LaTeX editor with preview and PDF compile. `/resume-context.json` is built from the site's own content as source material. `npm run artifact` (after `npm run build`) produces the single-file Claude artifact version, which asks Claude directly on the viewer's own plan
- Command palette: `Ctrl`/`⌘` + `K` to navigate, open the resume, toggle theme
- Light/dark theme, persisted, applied before first paint so it never flashes
- Project filter by audience, linkable as `/projects.html?lens=defense`
- Photo strip that scrolls by touch, trackpad, keyboard or its two buttons
- Contents list on long write-ups that marks the section being read
- JSON-LD `Person` schema, per-page canonical URLs and Open Graph tags
- Accessibility: skip link, one `<h1>` per page, visible focus states, AA contrast

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds, validates,
smoke-tests, and publishes `dist/` to GitHub Pages via the Pages artifact.

> **One-time setting:** the repository's *Settings → Pages → Build and
> deployment → Source* must be **GitHub Actions**, not "Deploy from a branch".
> The site no longer serves hand-written HTML from the repository root.

Every other branch and pull request runs `.github/workflows/ci.yml`, which does
the same build and checks without deploying.
