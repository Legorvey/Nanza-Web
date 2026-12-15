<div align="center">
  <img src="public/images/favicon.png" alt="N. brand mark" width="84" height="84" />
  <h1>Nazwa Az Zahra Portfolio</h1>
  <p>
    Personal communications portfolio for Nazwa Az Zahra, focused on creative marketing, branding, content production, and community campaigns.
  </p>
  <p>
    <img src="https://img.shields.io/badge/React-19-15161b?style=flat-square&logo=react&logoColor=61dafb" alt="React 19" />
    <img src="https://img.shields.io/badge/Vite-8-15161b?style=flat-square&logo=vite&logoColor=ffd62e" alt="Vite 8" />
    <img src="https://img.shields.io/badge/React_Router-7-15161b?style=flat-square&logo=reactrouter&logoColor=ca4245" alt="React Router 7" />
    <img src="https://img.shields.io/badge/GSAP-3-15161b?style=flat-square" alt="GSAP 3" />
    <img src="https://img.shields.io/badge/Lenis-1.3-15161b?style=flat-square" alt="Lenis" />
  </p>
  <p>
    <a href="#overview">Overview</a> ·
    <a href="#features">Features</a> ·
    <a href="#technology-stack">Technology Stack</a> ·
    <a href="#project-structure">Project Structure</a> ·
    <a href="#local-development">Local Development</a> ·
    <a href="#production-build">Production Build</a> ·
    <a href="#deployment">Deployment</a> ·
    <a href="#quality-and-verification">Quality</a>
  </p>
</div>

---

## Live Website

This repository is prepared as a local release candidate and has not yet been deployed to a public production domain. Once hosted, configure the production domain in `public/robots.txt`, add a production `sitemap.xml` with canonical URLs, and supply a `1200x630` social preview image (`og:image`).

## Overview

A single-page React portfolio presenting Nazwa Az Zahra's work as a Communication Science student at Telkom University specializing in Marketing Communication. Project records, experience, education, capabilities, and site configuration are maintained in structured JavaScript modules under `src/content/` rather than hard-coded inside UI components.

## Features

- **Editorial Portfolio Presentation:** Warm Ivory and Blush editorial palette paired with self-hosted Newsreader display typography and IBM Plex Sans body copy.
- **Project Archive & Case Studies:** Filterable `/work` archive with discipline controls (`Marketing`, `Branding`, `Content`, `Campaigns`) and conditional `/work/:slug` case-study pages rendered only for entries with authored methodology prose.
- **Floating Glass Navigation:** Responsive fixed capsule navigation bar with active-route indicators, keyboard focus management, and an accessible mobile drawer.
- **Interactive Focus Exploration:** Keyboard- and pointer-accessible discipline switcher pairing editorial summaries, featured project spotlights, and vector illustrations.
- **Interactive Living Fur Footer:** Canvas-rendered interactive plush footer with viewport-gated initialization, offscreen/hidden-tab pausing, adaptive frame cadence, opt-in procedural Web Audio, and a static image fallback under `prefers-reduced-motion: reduce`.
- **Responsive & Accessible Foundation:** Keyboard navigation, skip-to-content link, route-change focus management, ARIA live status announcements, and reduced-motion overrides across all breakpoints.

## Technology Stack

| Layer | Technology |
|---|---|
| UI Framework | React 19 (`react`, `react-dom`) |
| Routing | React Router 7 (`react-router`) |
| Build Tooling | Vite 8 (`vite`, `@vitejs/plugin-react`) |
| Styling | Vanilla CSS with custom-property design tokens |
| Typography | Self-hosted `@fontsource-variable/newsreader` and `@fontsource/ibm-plex-sans` |
| Motion & Scroll | GSAP (`gsap`) and Lenis (`lenis`) |
| Linting | Oxlint (`oxlint`) |

## Project Structure

```text
public/
  Resume.pdf                  Public resume PDF
  _headers                    Cloudflare Pages static security & cache headers
  robots.txt                  Crawler rules (blocks internal preview/prototype paths)
  images/                     Approved brand mark, favicons, portrait, and project media
src/
  components/
    blocks/                   Case-study content blocks (text, image, gallery, video, quote)
    layout/                   Header, Living Fur Footer, PageShell, Container
    sections/                 Homepage bands (Hero, SelectedWork, Capabilities, ContactBlock)
    ui/                       Shared UI primitives (Button, Figure, ProjectVisual, TextLink)
  content/                    Site config, capabilities, about, experience, education, projects
  lib/                        Content helpers, safe URL validation, scroll & motion hooks
  pages/                      Route views (Home, Work, CaseStudy, About, NotFound)
  styles/                     Design tokens, base styles, layout grid, and motion styles
index.html                    Document shell, Open Graph/Twitter metadata, JSON-LD
vercel.json                   Vercel SPA rewrite and security/cache headers
vite.config.js                Vite build config and local-only review isolation
```

## Local Development

Run commands individually in PowerShell:

```powershell
npm install
npm run dev
```

To add or update a published project record:

1. Copy `src/content/projects/_template.js` to `src/content/projects/<slug>.js` (lowercase kebab-case matching `slug`).
2. Populate required metadata (`title`, `organization`, `role`, `disciplines`, `summary`, `objective`, `impact`) and set `published: true`.
3. Place approved images in `public/images/projects/<slug>/` and verify `npm run lint` and `npm run build`.

## Production Build

```powershell
npm run lint
npm run build
npm run preview
```

Production builds exclude `_drafts/` directories, prototype routes, and local-only media middleware.

## Deployment

The built `dist/` directory is a static single-page application compatible with both **Vercel** and **Cloudflare Pages**:

- **Vercel:** Configured via `vercel.json` with an SPA rewrite to `/index.html`, security headers (`Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`), and immutable caching for `/assets/*`.
- **Cloudflare Pages:** Configured with `npm run build` as the build command, `dist` as the build output directory, automatic SPA fallback when serving static assets without a root `404.html`, and security/cache headers via `public/_headers`.

After deploying to the production domain, verify live HTTP response headers, direct navigation to nested routes (`/work`, `/about`), resume PDF delivery, and favicon/metadata tags.

## Quality and Verification

Before release candidate sign-off, verify:

- `npm run lint` passes with zero warnings or errors.
- `npm run build` completes cleanly with no draft or local-review leakage in `dist/`.
- `npm audit` reports zero known vulnerabilities in both production and development dependency trees.
- Production preview (`npm run preview`) renders without console errors, broken links, or horizontal overflow across desktop and mobile viewports.

## Ownership

Portfolio content, brand assets, and project materials belong to Nazwa Az Zahra.
