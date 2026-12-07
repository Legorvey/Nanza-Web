# Nazwa Az Zahra Portfolio (`nanza-portfolio`)

Editorial communications portfolio covering marketing, branding, and HR / human capital. Built as a content-first React + Vite single-page application where all project data lives in `src/content/` outside UI components.

## Tech Stack

- **Framework:** React 19 + Vite 8
- **Routing:** `react-router` v7 (route-level code splitting with `React.lazy`)
- **Typography:** Self-hosted `@fontsource-variable/newsreader` and `@fontsource/ibm-plex-sans`
- **Styling:** Vanilla CSS with custom-property tokens (`src/styles/tokens.css`, `base.css`, `layout.css`, plus co-located component styles)
- **Linting:** `oxlint` (`react`, `oxc`, `jsx-a11y`, `import` plugins)
- **Hosting:** Vercel (`vercel.json` SPA fallback rewrites)

## Local Development

Run commands in PowerShell from the repository root:

```powershell
npm install
npm run dev
```

Verify code quality and production build:

```powershell
npm run lint
npm run build
npm run preview
```

## Project Structure

```text
public/
  Resume.pdf                # Linked from Header, Footer, About, and Contact
  robots.txt
  sitemap.xml
  images/
    favicon.png
    projects/<slug>/        # Case study images
src/
  content/
    site.config.js          # Name, role, contact, socials, nav, SEO defaults, showPlaceholders
    capabilities.js         # Marketing, Branding, HR capability lists
    about.js                # Bio, portrait config, process steps, strengths, tools
    experience.js           # Experience timeline entries
    education.js            # Education entries
    projects/
      _template.js          # Copy-paste case study schema (ignored by loader)
      *.js                  # Auto-loaded via import.meta.glob
  components/
    layout/                 # Header, Footer, PageShell, Container
    ui/                     # Button, TextLink, Tag, Figure, Metric, Quote, SectionLabel
    blocks/                 # Case study blocks (Text, Image, Gallery, Video, Deck, Quote)
    sections/               # Home sections (Hero, SelectedWork, Capabilities, AboutTeaser, ContactBlock)
  pages/                    # Home, Work, CaseStudy, About, NotFound
  lib/                      # projects loader, schema validator, discipline registry
  styles/                   # Design tokens, base element rules, 12-column grid layout
```

## How to Add a Project

You do not need to edit any React component to publish a new case study:

1. Copy `src/content/projects/_template.js` to `src/content/projects/<slug>.js` using lowercase kebab-case.
2. Set `slug` to match the filename (without `.js`).
3. Fill in `title`, `client`, `year`, `role`, `disciplines` (subset of `['marketing', 'branding', 'hr']`), `summary`, and `story` stages (`context`, `problem`, `approach`, `execution`, `outcome`, `retrospective`). Empty stages are hidden automatically.
4. Put images inside `public/images/projects/<slug>/` (WebP or AVIF preferred; see `PLACEHOLDERS.md` for dimensions and size budgets) and reference them as `/images/projects/<slug>/<file>.webp` with descriptive `alt` text.
5. Set `placeholder: false` and `published: true`.
6. Once real projects replace the seed placeholders, set `showPlaceholders: false` in `src/content/site.config.js`.
7. Run `npm run lint` and `npm run build`, and check the browser console in `npm run dev` for any schema validator warnings.

## Deployment (Vercel)

`vercel.json` configures rewrites from `/(.*)` to `/index.html` so deep links such as `/work` and `/work/<slug>` resolve cleanly without 404 errors.

## Related Documentation

- [DESIGN.md](DESIGN.md): Visual tokens, palette contrast proofs, typography scale, grid rules, and banned patterns.
- [AGENTS.md](AGENTS.md): Rules and CLI workflow for AI agents editing this repository.
- [PLACEHOLDERS.md](PLACEHOLDERS.md): Checklist of missing images and unconfirmed owner content.
