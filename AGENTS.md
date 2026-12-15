# AGENTS.md

Operating rules for AI coding agents working on the Nazwa Az Zahra portfolio (`Nanza-Portfolio`).

Read this file, then `DESIGN.md`, before any edit. `AGENTS.md` covers process, content truth, and copy.
`DESIGN.md` covers everything visual. If the two ever disagree, stop and ask the owner. Do not pick one yourself.

**Current phase.** Phase 2.5 hero and masthead (`1f47562`) are approved and frozen. Phase 3 migrated global design tokens to the Warm Blush Editorial palette (`src/styles/tokens.css`), staged all 9 project records and synchronized profile/experience/education/capabilities drafts under `_drafts/`, and documented the motion audit. Phase 4 correction + Phase 5 removed `MeetNazwa` from Home (keeping `public/images/nazwa-formal-portrait.png` and personal bio exclusive to `/about`), updated the IA (`Hero -> Selected Work -> Creative Disciplines -> Contact -> Footer`), redesigned **Selected Work**, **Creative Disciplines**, **Contact**, the colophon **Footer**, the **Work** archive (with GSAP Flip filtering and text-led folios), and the shared **CaseStudy** template (`ProjectVisual` editorial art direction, deduplicated summary/context, single-render metrics), and added dev-only `/preview` + localhost-only whitelisted candidate media review (`?drafts=1&media=1`). The dedicated About page redesign is reserved for the next phase. Keep the existing stack and dependency set. HANDOFF.md records each phase's scope and verification.

---

## 1. Goal

A portfolio that reads as if a careful human designer and editor made it for one specific person.
Not a template, not a generic "AI landing page", no inflated claims.

The test before calling anything done:

> If Nazwa's name were swapped for someone else's, would the site still feel specific to her,
> or could it belong to any random marketer? If it could belong to anyone, it is too generic. Rework it.

## 2. Owner and Audience

**Known facts** (these come from the current site. Use them, do not embellish them):

- Name: Nazwa Az Zahra.
- Communication Science student at Telkom University specializing in Marketing Communication.
- Work so far spans marketing, branding, content production, employer branding, news reporting, and community campaigns (6 currently published projects in `src/content/projects/`, plus 9 staged Phase 3 drafts in `src/content/projects/_drafts/` awaiting owner publication approval).
- Strengths and tools are maintained in `src/content/about.js` and `src/content/capabilities.js` (with synchronized Phase 3 drafts in `src/content/_drafts/`).
- Contact: `nazraza0408@gmail.com`, LinkedIn `https://www.linkedin.com/in/zahra-nazwa`,
  Instagram `https://instagram.com/nanza.azhhr`, resume at `public/Resume.pdf`.
- Approved visual assets: `public/images/projects/mimu.jpg` (hero crop + MiMu list artwork; do not overwrite) and `public/images/nazwa-formal-portrait.png` (817x1075, approved for About/profile work, not the hero).

**Unconfirmed. Ask the owner, never assume:**

- `[TODO: confirm]` HR / Human Capital as a discipline. No current project shows it. Leave it out until she confirms.
- `[TODO: confirm]` Current availability. The old site says "Available for Q3 2026 Internships", which is out of date.
  Render no availability line until she confirms.
- `[TODO: confirm]` Project years. The existing portrait is authorized for the development studies.

**Audience:** recruiters, hiring managers, agencies, and HR leads. They skim. Most of them decide within
30 seconds based on what she did, for whom, and what changed as a result.

## 3. Stack, Dependencies, Commands

- React 19, Vite 8, vanilla CSS with custom-property tokens, `oxlint`.
- **Dependencies you may add:** `react-router` (v7, import from `react-router`), `@fontsource-variable/newsreader`,
  `@fontsource/ibm-plex-sans`. Any other dependency needs the owner's approval first.
- **Page metadata:** use React 19's built-in `<title>` and `<meta>` hoisting. Do not add `react-helmet`.
- **Hosting:** Vercel. Create `vercel.json` with an SPA rewrite (`{"rewrites":[{"source":"/(.*)","destination":"/index.html"}]}`).
- **Shell:** the owner works on Windows (PowerShell). Do not chain commands with `&&` in instructions you give her.

Run after every phase, and again before declaring work complete:

```bash
npm run lint
npm run build
```

Preview with `npm run dev` (development) or `npm run preview` (production build).

## 4. Current State (before the rebuild)

The current single-page app conflicts with `DESIGN.md` in almost every way. Treat it as a **content source only**.
Do not reuse its CSS or structure.

| Current item | Location | Action |
|---|---|---|
| AOS scroll animations | `package.json`, `App.jsx`, `main.jsx`, `data-aos` attributes | Remove the dependency and every usage |
| Typewriter hero ("A Passionate ...") | `Hero.jsx` | Remove |
| Two `<h1>` tags in the hero | `Hero.jsx` | Change to one `<h1>` per page |
| Dark mode toggle and `data-theme` | `Navbar.jsx`, `index.html`, `index.css` | Remove (single theme, see `DESIGN.md` §2) |
| FontAwesome CDN and Google Fonts links | `index.html` | Remove. Fonts are self-hosted via `@fontsource` |
| Glassmorphism, shadows, gradients | `index.css` (899 lines) | Delete the file and replace it with the token system |
| Fake newsletter form (`alert('Thanks for subscribing!')`) | `Footer.jsx` | Remove |
| Dead `href="#"` Privacy and Terms links | `Footer.jsx` | Remove |
| Pulsing availability dot, emoji (🚀 📋 ✅) | `Footer.jsx` | Remove |
| Tool logo image wall | `About.jsx`, `public/images/tools/` | Replace with a plain text list, then delete the images |
| Back-to-top floating button | `BackToTop.jsx` | Remove. The footer gets a plain "Back to top" link |
| Banned or slop copy in meta tags ("passionate") | `index.html` | Rewrite from content data |
| Unused Vite assets | `src/assets/*`, `public/icons.svg`, `public/favicon.svg` | Delete if nothing references them |
| `"name": "temp-vite"` | `package.json` | Rename to `nanza-portfolio` |
| README advertising glassmorphism, dark mode, AOS | `README.md` | Rewrite to match the new site |

**Content worth keeping:** the 6 projects in `Projects.jsx`, the bio facts and strengths in `About.jsx`,
and the email, social, and resume links in `Footer.jsx` and `Navbar.jsx`. Only `public/images/projects/mimu.jpg`
exists. The other 5 project images are missing and must use the placeholder rule in `DESIGN.md` §9.

## 5. Target Repository Map

```text
src/
  content/                  # ALL facts and copy live here. Components never hard-code them.
    site.config.js          # Name, role line, contact, socials, resume path, nav, SEO defaults
    capabilities.js         # Disciplines and their plain-language service lists
    about.js                # Bio paragraphs, "How I work" points (owner-approved), tools list
    experience.js           # From Resume.pdf only
    education.js            # From Resume.pdf only
    _drafts/                # Dev-only synchronized drafts (about, capabilities, experience, education); excluded from prod builds
    projects/
      _template.js          # Documented schema, never rendered (filename starts with "_")
      _drafts/              # Phase 3 staged project drafts (`published: false`, excluded from prod builds)
      <slug>.js             # One file per project, loaded with import.meta.glob('./projects/[!_]*.js', { eager: true })
  components/
    layout/                 # Header, Footer (editorial colophon), PageShell, Container
    ui/                     # Button, TextLink, Tag, Figure, ProjectVisual, Metric, Quote, SectionLabel
    blocks/                 # Case study blocks: Text, Image, Gallery, Video, Quote
    sections/               # Home: Hero (+ artwork/), SelectedWork (+ useSelectedWorkMotion), Capabilities (+ useDisciplinesMotion), ContactBlock (+ useContactMotion)
  pages/                    # Home, Work, CaseStudy (+ useCaseStudyMotion), About, NotFound
  lib/                      # projects loader, siteContent, previewState, projectArtDirection, dev-only draftPreview & schema validator, discipline helpers
  styles/                   # tokens.css, base.css, layout.css; component CSS sits next to its component
public/
  Resume.pdf                # Keep this path. Existing links point to it
  images/
    projects/<slug>/        # Project images
    og.jpg, favicon.png     # Social preview (1200x630) and favicon
PLACEHOLDERS.md             # Every missing image, unconfirmed fact, and [TODO] waiting on the owner
vercel.json
```

## 6. Build Order

Work in phases. After each phase: run lint and build, confirm the page still renders, and make one commit with a
conventional message (`refactor:`, `feat:`, `style:`, `docs:`, `chore:`). Do not start a phase while the previous one is failing.

1. **Strip.** Remove AOS, the typewriter, the theme toggle, the FontAwesome and Google Fonts links, the fake form,
   and the dead links. Expect the site to look broken at this point.
2. **Foundation.** Add `tokens.css`, `base.css`, `layout.css` and the fonts, exactly as specified in `DESIGN.md`.
   Delete `index.css`.
3. **Content.** Create `src/content/`, move every fact out of the components, write `_template.js`, and migrate
   the 6 projects (§8). Create `PLACEHOLDERS.md`.
4. **Routing and layout.** Add `react-router`, `PageShell`, `Header` (with the mobile menu drawer), `Footer`,
   `NotFound`, and `vercel.json`.
5. **Pages.** Build Home, Work, CaseStudy, and About following the blueprints in `DESIGN.md` §8.
6. **Polish and QA.** Work through the Definition of Done (§11), rewrite `README.md`, then report to the owner.

## 7. Content Truth (Hard Rules)

- **Never invent facts.** No made-up metrics, clients, dates, quotes, testimonials, employers, awards, or tool skills.
- **Fact sources, in order of trust:** (1) the owner, (2) `public/Resume.pdf`, (3) the current components listed in §4.
  If you cannot read the PDF, record `[TODO: from resume]` entries in `PLACEHOLDERS.md` and leave `experience.js` /
  `education.js` empty so those sections stay hidden until confirmed. Do not infer them.
- **Existing claims stay exactly as strong as the owner wrote them.** Keep "100,000+ views", "1.5 million impressions",
  "two active branches", and "highest sales during university Market Day" word for word. Do not round them up,
  add timeframes, or turn qualitative impact ("expanded reseller networks") into numbers. Each one gets
  `note: 'Owner-reported. [TODO: source and timeframe]'` and a line in `PLACEHOLDERS.md` so she can confirm it.
- **Missing data means hidden UI, not filler.** If a field is empty, its element does not render: no empty heading,
  no "Coming soon" section, and no `<a>` without a real URL.
- **Placeholders are explicit.** Use `[TODO: ...]` or `[METRIC: ...]` in content files. Placeholder text must never
  show in a production build. Strip it, or leave the element out of the render.
- **Do not generate images of people, logos, or mockups** to fill gaps. Use the placeholder rule in `DESIGN.md` §9.

## 8. Projects

### Schema (`_template.js` must document every field)

| Field | Required | Notes |
|---|---|---|
| `slug` | yes | Lowercase kebab-case, same as the filename |
| `title` | yes | Plain name, e.g. `MiMu Social Media Campaign` |
| `organization` | yes | Brand, client, or institution as the owner wrote it |
| `role` | yes | Her role, exactly as written |
| `disciplines` | yes | Non-empty subset of `['marketing', 'branding', 'content', 'campaign']` |
| `summary` | yes | One or two sentences, 160 characters max |
| `objective` | yes | From the existing data |
| `impact` | yes | From the existing data, wording kept |
| `year` | no | Leave it out until confirmed. Never guess |
| `cover` | no | `{ src, alt, ratio }`. Missing means the typographic cover from `DESIGN.md` §9 |
| `metrics` | no | `[{ value, label, note }]`. `note` holds the source and timeframe |
| `story` | no | Stages in fixed order: `context`, `problem`, `approach`, `execution`, `outcome`, `retrospective` |
| `links` | no | `[{ label, href }]`. Leave out entries with an empty `href` |
| `textLed` | no | `true` omits the empty cover slot in CaseStudy when no project image is supplied |
| `featured`, `order` | no | Home shows `featured: true` sorted by `order` |
| `published` | yes | `false` hides the project everywhere (and drafts in `_drafts/` stay excluded from prod builds) |

**Case study pages only exist when there is a case to tell.** A project gets a `/work/:slug` page only if
`story.approach` or `story.execution` has real prose. Otherwise the Work list shows objective, role, and impact
inline and the row does not link anywhere. No thin pages padded with repeated summary text.

### Migrating the existing 6

Map the old `category` values to `disciplines` (`campaign` to `campaign`, `content` to `content`,
`marketing` to `marketing`). Add `branding` only where her own role says so (MiMu: "Chief Branding Officer").
Keep `objective`, `role`, and `impact` text. You may fix grammar, but not meaning. Write `story` stages only from
what the owner supplies later.

### Adding a project later

Copy `_template.js` to `<slug>.js`, fill it in, put images in `public/images/projects/<slug>/` (WebP preferred,
sizes in `DESIGN.md` §9), and run lint and build. Check the dev console for schema warnings. No component edits.

## 9. Copy Rules

Voice: first person, plain, specific, and calm. Write the way she would explain her work to a recruiter in person.
Show what she did and what changed, not adjectives about herself.

- **No em dashes (`—`)** anywhere in UI copy, content files, or meta tags. Use commas, periods, colons, or parentheses.
- **Banned words and phrases:** passionate, driven, results-oriented, dynamic, creative storyteller, storyteller,
  creative space, out-of-the-box, thrive, fast-paced, impactful, amazing, touch of elegance, unlock, elevate, craft,
  journey, synergy, leverage, seamless, cutting-edge, innovative, world-class, "data-driven" (unless the data is shown).
- **No generic CTAs:** "Explore My Works", "Learn More", "Get Started", "Discover", "Let's create something amazing".
  Name the action: "See selected work", "Read the MiMu case study", "Download resume (PDF)", "Email Nazwa".
- **No exclamation marks** in headings or CTAs. No emoji in UI.
- **Numbers:** only with a source (§7). Use tabular numerals as styled in `DESIGN.md`.
- Keep the hero to one `<h1>` and at most two short supporting sentences.

## 10. Accessibility and Function (Hard Rules)

- One `<h1>` per page and no skipped heading levels. Landmarks: `header`, `nav`, `main`, `footer`. Include a skip link to `main`.
- Every image has meaningful `alt`, or `alt=""` if it is decorative.
- Actions are `<button>`, navigation is `<a href>`. No clickable `div`.
- Project filters are buttons with `aria-pressed`. The mobile menu button has `aria-expanded` and `aria-controls`,
  closes on `Escape`, and returns focus to the button when it closes.
- The copy-email button announces success through an `aria-live="polite"` region and falls back to `mailto:` if the
  clipboard API fails.
- External links: `target="_blank"` with `rel="noreferrer"` and a visible or screen-reader hint "(opens in new tab)".
  The resume link says "(PDF)".
- Contrast, focus ring, tap targets, and reduced motion follow `DESIGN.md` §3, §6, and §7.
- On route change, scroll to the top and move focus to the page `<h1>` (or `main`). Set a unique `<title>` per page.

## 11. Definition of Done

Do not report "done" until all of these pass. List the evidence in your final report, item by item.

- [ ] `npm run lint` and `npm run build` pass with no new warnings.
- [ ] No console errors or schema warnings in `npm run dev` on any route, including an unknown route (404).
- [ ] Slop scan returns nothing (run from the repo root in PowerShell; `rg` with the same patterns is also fine if installed):
  ```powershell
  $files = Get-ChildItem -Path src, index.html -Recurse -File
  Select-String -Path $files -Pattern "—"
  Select-String -Path $files -Pattern "\b(passionate|driven|results-oriented|dynamic|storyteller|creative space|out-of-the-box|thrive|fast-paced|impactful|amazing|touch of elegance|unlock|elevate|craft|journey|synergy|leverage|seamless|cutting-edge|innovative|world-class|explore my works|learn more|get started|discover)\b"
  Select-String -Path ($files + (Get-Item package.json)) -Pattern "aos|font-awesome|fontawesome|fonts\.googleapis|backdrop-filter|data-theme"
  Select-String -Path (Get-ChildItem -Path src -Recurse -File) -Pattern "box-shadow"
  Select-String -Path (Get-ChildItem -Path src/components, src/pages -Recurse -File) -Pattern 'href="#"|\[TODO|\[METRIC|🚀|📋|✅'
  ```
  Review gradient declarations against DESIGN.md section 3.
  `box-shadow` is allowed only as `box-shadow: none`. Verify `"data-driven"` does not appear unless paired directly with sourced data.
- [ ] Keyboard only: Tab through every page. Every control is reachable, the focus ring is visible, the menu opens
  and closes with Escape, and the skip link works.
- [ ] Every link and button checked one by one (nav, filters, copy email, resume, socials, case study links, 404 link).
  Report each as "control -> result".
- [ ] Checked at 360px, 768px, 1280px, and 1920px. No horizontal scroll, and no text overflowing its container.
- [ ] `prefers-reduced-motion: reduce` turns off all transitions.
- [ ] Each existing fact appears with its wording unchanged, and every unconfirmed item is listed in `PLACEHOLDERS.md`.
- [ ] Do not quote Lighthouse or Web Vitals numbers you did not measure. Write "not measured" instead.

## 12. Stop and Ask the Owner When

- A fact, number, date, photo, or discipline is missing or unclear.
- You want a dependency, section, page, or visual technique that `DESIGN.md` does not cover.
- A rule in this file and a rule in `DESIGN.md` conflict, or a rule blocks something the owner asked for.
- You are about to delete owner content (text or images) that §4 does not list for removal.

## 13. Related Files

- `DESIGN.md`: tokens, typography, components, motion, page blueprints, image rules, visual bans.
- `PLACEHOLDERS.md`: open items waiting on the owner (created in phase 3).
- `README.md`: human-facing setup and "how to add a project" guide (rewritten in phase 6).
