# DESIGN.md

Visual direction and design system contract for the Nazwa Az Zahra portfolio (`Nanza-Portfolio`).

Every UI component, layout, and stylesheet in this repository must follow this specification.
`DESIGN.md` owns visual direction, tokens, components, motion, page blueprints, and visual bans.
`AGENTS.md` owns process, content truth, copy rules, and verification. Do not duplicate copy rules here.

---

## 1. Approved direction & Phase 3+ principles

Fashion Editorial (50%), Creative Journal (35%) and Contemporary Creative Studio (15%) guide the mood.
Give one subject the most space in each composition. Use the owner's photography, expressive Newsreader
display sizes, occasional italic emphasis and IBM Plex Sans for a clear professional introduction.
Space, alignment and purposeful transitions establish the rhythm. Omit ornamental indices, scrapbook props,
badges and simulated memorabilia.

### Design principles (Phase 3+)

- **One focal point per composition & anti-redundancy (Phase 5.1+).** Design for human attention, not database completeness. Establish one primary focal point per project and subordinate all other details. Never display category eyebrows (`MARKETING · CONTENT · CAMPAIGNS`), redundant organization labels, or public CV provenance notes (`"My CV reports..."`) on homepage spreads; keep detailed outcomes, methodology, and secondary metrics in the case study.
- **No decorative dividers, mats, or hard section seams (Phase 5.1+).** Do not use horizontal separator lines between headers, spreads, focus rows, or adjacent homepage sections, and do not wrap authentic artwork (`mimu.jpg`) in decorative frames or mats. Group content through whitespace, scale, typography, and alignment. Keep the homepage on a continuous Warm Ivory (`#fff9f5`) canvas with mirrored fold washes (`ellipse 72vw 48vh at bottom left` -> `top left`, `#f2bccb88`).
- **Wide desktop editorial measure (Phase 5.3+).** Homepage editorial bands use `min(88vw, 1440px)` on desktop (`>= 1024px`) with reading paragraphs capped around `46ch` and visual-right copy (`justify-self: end`) positioned directly beside its visual gutter.
- **Single-tab-stop project links & unboxed editorial text actions (Phase 5.3+).** When a case study exists, use one semantic `<Link>` inside the project `<h3>` with a stretched `::after` hit area covering the spread so visual, title, and `"Explore project"` action operate as one keyboard tab stop without nested anchors. Homepage editorial action controls (`"Explore all projects"`, `"Explore project"`, `"Explore <focus> projects"`) are unboxed Functional Rose (`#85374e`) text actions with no persistent underline or directional arrow, revealing a `1.5px` bottom rule and shifting to Dark Ink (`#402c35`) on hover/focus without turning project headings rose.
- **Visual continuity between sections.** Carry paper, surface tones, typography, and selective blush/peach washes deliberately across transitions rather than hard stacking unrelated templates.
- **Intentional per-section composition.** Give each section its own spatial layout; avoid repetitive cards and generic AI-generated layouts.
- **Motion must serve the content.** Keep entrances, scroll depth, and pointer responses scoped and readable, never decorative noise, and never dim readable text opacity across rest or scroll states.
- **Preserve authentic photography.** Never alter, upscale, crop embedded reporting captions unnecessarily, or invent photography or logos.
- **Hero as quality benchmark.** The owner-approved Phase 2.5 hero and masthead (`1f47562`) are frozen and serve as the quality bar for subsequent sections.

### Retired legacy requirements

Phase 3 retires legacy constraints that conflicted with the Warm Blush Editorial direction:

- Legacy umber-and-tan palette (`#f7f3ed`, `#efe9df`, `#794a34`, `#1e1714`) is retired in `src/styles/tokens.css`.
- Mandatory numbered section markers (`01 / ...`), mandatory horizontal ruled indexes, and repetitive editorial list compositions are retired for upcoming Phase 4+ sections. Functional borders, accessible labels, and focus indicators remain required.

### Authorized information architecture (Phase 5+)

The owner authorized the following page architecture (About page redesign is reserved for the next phase):

- **Home (`/`):** `Hero -> Selected Work -> Creative Disciplines -> Contact -> Footer`
- **Work (`/work`, `/work/:slug`):** `Project archive -> Project exploration -> Individual case studies`
- **About (`/about`):** `Portrait -> Personal introduction -> Experience -> Education -> Capabilities -> Recognition -> Resume -> Contact`

## 2. Phase 1 studies (archived after owner review)

- Fashion Editorial pairs a large two-line name with a masked portrait and a quieter project credit.
- Creative Journal places a greeting alongside a portrait, with gentle depth as the project image enters.
- Contemporary Creative Studio treats the name as a wide typographic masthead and moves the next title with scroll.

Each route has one hero and a short project section. Preserve native touch and keyboard scrolling.
Use a scoped GSAP timeline and the existing Lenis clock. Reduced motion shows the resting composition.
The typography, crops, sequencing and layouts above are proposals.

## 3. Approved Warm Blush Editorial palette, tokens, and contrast

Phase 3 migrates the global design system (`src/styles/tokens.css`) to the approved **Warm Blush Editorial** palette across all routes while preserving the frozen Phase 2.5 hero and masthead appearance.

### Primitive & semantic tokens (`src/styles/tokens.css`)

| Role | Token | Value | Legacy alias | Notes |
|---|---|---:|---|---|
| Primary background | `--color-bg` | `#fff9f5` (`--palette-ivory`) | `--color-paper` | Warm Ivory paper |
| Secondary surface | `--color-surface` | `#f7edf0` | `--color-surface` | Blush-tinted ivory surface |
| Warm secondary surface | `--color-surface-warm` | `#faefe8` | | Soft peach-tinted ivory surface |
| Primary text | `--color-text` | `#402c35` (`--palette-ink`) | `--color-ink` | Dark Ink / Dark Plum |
| Muted text | `--color-text-muted` | `#66505a` | `--color-muted` | Metadata, captions, secondary copy |
| Decorative accent | `--color-accent-decorative` | `#b84e69` (`--palette-rose`) | | Selective decorative emphasis only; never body text |
| Interactive accent | `--color-accent-interactive` | `#85374e` (`--palette-rose-functional`) | `--color-accent` | Links, active states, primary CTAs |
| Hover background | `--color-hover-bg` | `#fdf3f6` | | Subtle blush hover tint |
| Hover accent | `--color-hover-accent` | `#402c35` (`--palette-ink`) | `--color-accent-hover` | CTA hover fill |
| Borders | `--color-border` | `#826b75` | | Control and frame borders |
| Hairline rules | `--color-rule` | `rgba(64, 44, 53, 0.14)` | | Subtle structural dividers |
| Focus indicator | `--color-focus` | `#85374e` | | Visible `2px` focus outline (`offset: 3px`) |

Expressive palette primitives `--palette-blush` (`#f2bccb`) and `--palette-peach` (`#f4d3bd`) are reserved for selective corner gradients and expressive surfaces. A diffuse corner gradient may fade from blush or peach into ivory; keep gradients selective rather than applying them to every section. Preserve original image colors and illustration palettes. Avoid full-page animated filters, gradients on type, glowing blobs and repeated gradient panels.

### Verified WCAG contrast ratios

| Foreground | Ivory `#fff9f5` | Surface `#f7edf0` | Blush `#f2bccb` | Peach `#f4d3bd` |
|---|---:|---:|---:|---:|
| Dark Ink `#402c35` | `12.35:1` | `11.25:1` | `7.87:1` | `9.14:1` |
| Functional Rose `#85374e` | `7.58:1` | `6.91:1` | `4.83:1` | `5.61:1` |
| Muted `#66505a` | `7.04:1` | `6.41:1` | `4.48:1` | `5.21:1` |
| Border `#826b75` (non-text 3:1) | `4.67:1` | `4.25:1` | | |
| Decorative Rose `#b84e69` | `4.64:1` | `4.22:1` | `2.96:1` | `3.44:1` |

Use Dark Ink or Functional Rose for reading and interactive text, and never place Decorative Rose or Muted text on light Blush without verifying contrast. Keep touch controls at least 44px on each axis.

## 4. Typography

Self-hosted via `@fontsource-variable/newsreader` and `@fontsource/ibm-plex-sans` (`font-display: swap`).
Zero Google Fonts links or third-party font CDNs.

- **`--font-display`:** `'Newsreader Variable', 'Newsreader', Georgia, serif` (weights `400` and `500`, normal and
  italic, `font-optical-sizing: auto`). Chosen for print-grade optical sizing at display scale and calm authority in
  pull quotes.
- **`--font-body`:** `'IBM Plex Sans', system-ui, -apple-system, sans-serif` (weights `400`, `500`, `600`). Chosen for
  neutral grotesk legibility at small metadata sizes and native tabular numerals (`font-variant-numeric: tabular-nums`)
  on metrics, dates, and indices (`01`, `02`, `2026`).

### Fluid Type Scale (`tokens.css`)

| Token | Value | Line Height / Tracking | Usage |
|---|---|---|---|
| `--text-display` | `clamp(2.5rem, 1.5rem + 4.2vw, 4.75rem)` | `1.06` / `-0.02em` | Home hero statement, 404 display |
| `--text-h1` | `clamp(2rem, 1.4rem + 2.5vw, 3.5rem)` | `1.12` / `-0.02em` | Inner page titles, Case Study title |
| `--text-h2` | `clamp(1.5rem, 1.2rem + 1.25vw, 2.25rem)` | `1.2` / `-0.015em` | Section headings, Case Study stages |
| `--text-h3` | `clamp(1.2rem, 1.05rem + 0.6vw, 1.5rem)` | `1.3` / `-0.01em` | Project titles, subsection headings |
| `--text-lead` | `clamp(1.0625rem, 1rem + 0.35vw, 1.25rem)` | `1.5` / `0` | Standfirsts, summaries, pull leads |
| `--text-body` | `1rem` (`16px`) | `1.65` / `0` | Body prose (measure capped at `--measure: 62ch`) |
| `--text-sm` | `0.875rem` (`14px`) | `1.5` / `0` | Captions, metadata, secondary nav |
| `--text-label` | `0.75rem` (`12px`) | `1.3` / `0.08em` | Uppercase small-caps index labels (`01 / SELECTED WORK`) |

- Set `font-variant-numeric: tabular-nums` on all index numbers, metrics, years, and counts.
- Cap long-form prose containers at `--measure: 62ch`.

---

## 5. Layout, Grid & Spacing

- **Container:** `--container-max: 1240px`, fluid horizontal gutter `--gutter: clamp(1.25rem, 4vw, 3rem)`.
- **Desktop grid:** 12-column CSS grid with `--grid-gap: clamp(1rem, 2vw, 2rem)`.
- **Breakpoints (mobile-first, tested at `360px`, `768px`, `1280px`, `1920px`):**
  CSS custom properties cannot be used inside `@media` queries, so write literal pixel thresholds consistently:
  - **Base (`< 640px`):** Single-column stack, compact header with `"Menu"` button, minimum `44x44px` tap targets.
  - **Tablet (`@media (min-width: 640px)`):** 2-column reflow where content benefits (work index, galleries, capabilities).
  - **Desktop (`@media (min-width: 1024px)`):** Full 12-column editorial grid with asymmetric splits (`4/8`, `5/7`) and
    sticky metadata rails.

### Spacing Scale (`tokens.css`)

| Token | Value | Usage |
|---|---|---|
| `--space-1` | `0.25rem` (`4px`) | Tight inline gaps |
| `--space-2` | `0.5rem` (`8px`) | Label-to-content spacing, tag gaps |
| `--space-3` | `0.75rem` (`12px`) | Control padding, compact list rows |
| `--space-4` | `1rem` (`16px`) | Paragraph spacing, form/button gaps |
| `--space-5` | `1.5rem` (`24px`) | Card/row internal spacing, mobile blocks |
| `--space-6` | `2rem` (`32px`) | Component group separation |
| `--space-7` | `3rem` (`48px`) | Subsection breaks |
| `--space-8` | `clamp(3rem, 5vw, 5rem)` | Band padding, page headers |
| `--space-9` | `clamp(4rem, 7vw, 7.5rem)` | Major section breaks |

### Geometry & Elevation

- **Border radius:** `--radius-none: 0px` for figures, rules, drawers, and layout frames; `--radius-sm: 2px` for
  buttons, filter controls, and tags. Never use pill-shaped cards or uniform large radii (`>= 12px`).
- **Elevation:** Flat paper plane (`box-shadow: none`). Hierarchy comes from typography, whitespace, 1px hairline
  rules, and `--color-surface` tonal shifts.

---

## 6. Components & Interactive States

### Base Interaction Rules (`base.css`)

- Set `cursor: pointer` once in the base layer for enabled interactive controls (`a[href]`, `button`, `summary`,
  `select`, `label[for]`). Disabled controls use `cursor: not-allowed`, `opacity: 0.45`, and no hover shift.
- Every control has distinct resting, `:hover`, `:active`, `:focus-visible`, and `:disabled` states that never rely
  on color alone (combine underline, border weight/color, background fill, or subtle position shift).
- Mobile tap targets must be at least `44px x 44px` (`min-height: 44px` on buttons, nav links, filter controls,
  and footer links on touch viewports).

### Header & Mobile Menu Drawer

- Solid Warm Ivory (`#fff9f5`) bar with no bottom border (`border-bottom: 0`) and `box-shadow: none`, using `position: sticky; top: 0; z-index: 20` and `--header-height` (`4.5rem`).
- Edge-aligned full-width container (`max-width: none`): `clamp(1rem, 4.5vw, 1.25rem)` (`16–20px`) horizontal padding on mobile (`< 640px`), and `clamp(1.125rem, 1.5vw, 1.5rem)` (`18–24px`) horizontal padding on tablet/desktop (`>= 640px`).
- Left: wordmark link (`Nazwa Az Zahra`) in `--font-body` (IBM Plex Sans), weight `600`, `clamp(1.0625rem, 1rem + 0.25vw, 1.25rem)` (`17–20px`), `-0.02em` tracking, Dark Ink (`#402c35`), with a prepared `.site-wordmark__mark` slot for a future owner-supplied custom mark. Never use `<h1>` for the navbar brand.
- Right (`>= 640px`): uppercase horizontal navigation (`WORK`, `ABOUT`) in `--font-body` `0.9375rem` (`15px`) weight `500` (`0.04em` tracking) with `1.375rem` (`22px`) spacing, followed by a single compact Dark Ink (`#402c35`) `"GET IN TOUCH"` CTA button (`0.9375rem` / `15px`, weight `500`, uppercase, `0.04em` tracking) with Warm Ivory (`#fff9f5`) text and `4px` radius (no arrow). Active route uses `aria-current="page"` with a `2px` Functional Rose (`#85374e`) bottom underline. Hovering nav links reveals the underline via GSAP `scaleX`; hovering the CTA shifts to Functional Rose (`#85374e`) (skipped under reduced motion).
- Mobile (`< 640px`): labeled uppercase button `"MENU"` (`border: 1px solid rgba(64, 44, 53, 0.14)`, `4px` radius, `min-height: 44px`, `aria-expanded`, `aria-controls`). Opens a full-width Warm Ivory drawer bordered by `rgba(64, 44, 53, 0.14)` listing `WORK`, `ABOUT`, and the `"GET IN TOUCH"` CTA as `44px+` rows. Closes on `Escape`, route change, or clicking the toggle again, and returns focus to the `"MENU"` button when closed.

### Buttons & Links

- **Primary button / CTA link:** `--color-accent` background, `--color-paper` text, `1px solid var(--color-accent)`,
  `--radius-sm`. Hover: `--color-ink` background and border. Active: `transform: translateY(1px)`.
- **Secondary button / CTA link:** transparent background, `--color-ink` text, `1px solid var(--color-border)`,
  `--radius-sm`. Hover: `--color-surface` background and `--color-ink` border. Active: `transform: translateY(1px)`.
- **TextLink:** `--color-ink` (or `--color-accent` for focal links) with `text-decoration: underline`,
  `text-underline-offset: 0.22em`, `text-decoration-thickness: 1px`. Hover: `text-decoration-thickness: 2px` and
  color shift to `--color-accent`.

### Filter Controls (Work Page)

- Horizontal wrapping row of `<button type="button" aria-pressed="true|false">` elements with `1px solid var(--color-border)`
  and `--radius-sm`.
- Active (`aria-pressed="true"`): `--color-ink` background, `--color-paper` text, `1px solid var(--color-ink)`.
- Inactive hover: `--color-surface` background, `--color-ink` border.

### Tags & Section Labels

- **SectionLabel:** `--text-label` uppercase in `--color-muted` with an optional tabular index (`SELECTED WORK` or `01 / SELECTED WORK`) and optional top `1px solid var(--color-rule)` divider where structurally useful. Numbered section prefixes are no longer mandatory in Phase 4+ sections.
- **Tag:** small-caps `--text-label` in `--color-muted`, either plain text separated by `/` or bordered
  `1px solid var(--color-rule)` on `--color-surface` with `--radius-sm`. Never pill capsules with status dots.

### Copy-Email Control

- Renders the plain email address (`nazraza0408@gmail.com`) and an explicit action button (`Copy email`) or combined
  button. On success, updates an `aria-live="polite"` status text inline (`Email copied`) without emoji or floating
  banners. Falls back to `mailto:nazraza0408@gmail.com` if clipboard access fails.

### Footer

- Separated by a top `1px solid var(--color-rule)`. Editorial colophon layout (2 or 3 asymmetric groups, not a
  4-column SaaS link tree): owner identity and year, primary + external links (`Work`, `About`, `Resume (PDF)`,
  `LinkedIn`, `Instagram`, `Email`), and a plain `"Back to top"` link (`href="#top"`). No newsletter form, no dead links.

### Empty & Error States

- **Empty filter state (Work):** plain message naming the empty filter plus a secondary `"Show all work"` button.
- **NotFound (`*`):** editorial `404` display number, single `<h1>`, one plain sentence, and links to Home and Work.

---

## 7. Motion & Reduced Motion

Match **MOTION 3**. The owner approved removing prior motion limits, including floating and parallax,
provided Anti Slop remains active. Every new effect must pass the Anti Slop purpose gate before editing and the delivery gate
before handoff. Approval of motion does not relax content truth, layout, contrast, or keyboard requirements.

| Token | Value | Usage |
|---|---|---|
| `--duration-fast` | `150ms` | Color, background, and border hover/active transitions |
| `--duration-base` | `220ms` | Link underline transitions, mobile drawer open/close |
| `--duration-reveal` | `850ms` | Project image openings and section entrances |
| `--duration-hero` | `1100ms` | Hero phrase reveal and vector index drawing |
| `--ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | All allowed state transitions |

- **Allowed, with a written purpose:** GSAP timelines for complete hero phrases (not character-by-character
  typing); first-visit ScrollTrigger image-frame openings and typographic section entrances; SVG path drawing
  that organizes real content; GSAP Flip filter reflow; existing control feedback and image-load transitions.
- **Revisit motion (owner-approved):** when a content group returns from above the viewport, settle its image
  and typography from a 38px upward offset over 950ms. Never replay a closing mask, fade out facts, or animate a focused
  group. Inner-page navigation uses a short heading and lead entrance, without delaying routing or focus.
  Hover and keyboard focus may interpolate underline position, thickness, and existing control colors.
- **Page turn:** native route view transitions reveal the incoming page with an 850ms paper-sheet opening;
  the outgoing page recedes over 500ms. The masthead stays in place. Unsupported browsers navigate normally.
- **Image depth:** crop existing images within their sized frames at 1.14 scale; scroll moves the crop by
  at most 36px in each direction on tablet/desktop. This brings project evidence and the owner portrait
  forward without moving reading text. Native touch scrolling remains intact.
- **Hover response:** project and portrait figures lift 10px and rotate 1.25 degrees while hovered, returning
  on pointer leave. Images zoom to 1.2. Controls lift 4px and text links shift 5px to acknowledge interaction.
  These are finite responses to input, not unattended loops. Touch and reduced motion skip these effects.
- **Section typography:** section headings and resume role titles reveal over 950ms in both scroll directions.
  Body prose stays opaque. Keyboard input completes heading entrances.
- **Vector treatment:** a small SVG branching index connects four actual work disciplines to native filter
  links in the hero metadata rail. It expresses the communications focus and doubles as navigation. Do not
  trace a portrait, invent a logo, or redraw project evidence to create decoration.
- **Scroll:** keep Lenis, native touch momentum, keyboard scrolling, anchors, and route positioning. Coordinate
  Lenis and ScrollTrigger on one animation clock. No scroll snapping, forced section stops, horizontal takeover,
  pinned reading sequences, or competing smooth-scroll implementations.
- **Choreography:** reveal a heading, image, or index deliberately; do not apply the same fade-up to every
  element. Keep entrance sequences under two seconds and never loop. Animate transforms and opacity where
  possible; use small image masks and SVG strokes only where their visual purpose is documented.
- **Resilience:** base CSS renders complete content without animation. Keep buttons and links available from
  the first frame. Finish any relevant reveal when a keyboard user focuses its content. Skip hero entrances
  for direct anchor navigation. Clean up timelines, event listeners, ticker callbacks, and ScrollTriggers on
  route changes. Refresh trigger positions after fonts/layout settle.
- **Reduced motion:** GSAP page animations and Lenis are disabled, including when the preference changes
  mid-animation. Revert all masks, strokes, transforms, and opacity to the fully readable base state immediately.
- **Forbidden:** AOS, arbitrary IntersectionObserver reveal systems, generic decorative illustration,
  typewriter text, cursor followers, unattended decorative loops, and pulsing dots.
- **Mandatory `base.css` override:**

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    transition-property: none !important;
    scroll-behavior: auto !important;
  }
}
```

### Motion Infrastructure Audit & Phase 4+ Integration Guidelines

Audited `src/lib/motion.js`, `src/lib/scroll.js`, `src/lib/useEditorialMotion.js`, `src/lib/useImmersiveMotion.js`, `src/lib/usePageMotion.js`, `src/lib/useArchiveMotion.js`, `src/lib/projectReveal.js`, `src/lib/scrollReveal.js`, and `src/components/sections/artwork/useArtworkMotion.js`:

1. **Shared clock & ScrollTrigger coordination:** `startSmoothScrolling()` in `src/lib/scroll.js` maintains one `Lenis` instance (`autoRaf: false`, `syncTouch: false`) driven by `gsap.ticker`, forwards scroll to `ScrollTrigger.update`, and resizes on `ResizeObserver(document.body)`. Under `prefers-reduced-motion: reduce`, Lenis is destroyed and native instant scrolling is used.
2. **Identified overlap 1 (`.figure__img` scale/transform collision):** `motion.css` assigns `scale: var(--image-scale, 1.14)` and `translate: 0 var(--image-drift, 0px)` to `.figure__img`. `useImmersiveMotion` scrubs `--image-drift` and toggles `--image-scale` (`1.14` to `1.2`) on hover, while `projectReveal.js` (`scale: 1.08 -> 1` + `clearProps: 'transform'`) and `useEditorialMotion` (`scale: 1.05 -> 1` + `clearProps: 'transform'`) animate GSAP `transform` on the exact same `.figure__img` node. Both should not mutate the same element concurrently.
3. **Identified overlap 2 (Global `h2` selector in `useImmersiveMotion`):** `PageShell` invokes `useImmersiveMotion(mainRef, route)`, which queries every `h2, .about-timeline__role, .about-lists__heading` inside `<main>` and attaches a `36px` clip-path upward reveal in both scroll directions. Phase 4 added a narrowly scoped opt-out via `[data-motion-scope="self"]`: `useImmersiveMotion` skips headings, `.figure__img`, and hover rows inside any section carrying `data-motion-scope="self"` so custom sections own their own animations without disabling sitewide motion.
4. **Identified overlap 3 (`.figure` / `.figure__frame` hover vs revisit):** `scrollReveal.js` applies a revisit `y: -38 -> 0` tween with `clearProps: 'transform'` on `.figure__frame`, while `useImmersiveMotion` animates `y: -10, rotation: -1.25` on `.figure` and clears on `focusin`. Keeping scroll-revisit and pointer-hover on separate wrappers avoids competing transform resets.
5. **Identified overlap 4 (Duplicate `fonts.ready` refresh calls):** `useEditorialMotion`, `useImmersiveMotion`, `useSelectedWorkMotion`, `useDisciplinesMotion`, `useContactMotion`, `useCaseStudyMotion`, and `useArchiveMotion` register `document.fonts.ready.then(() => ScrollTrigger.refresh())` listeners per mounted section/route.
6. **Target pattern for Phase 5+ (`useArtworkMotion`, `useSelectedWorkMotion`, `useDisciplinesMotion`, `useContactMotion`, `useCaseStudyMotion`):** Each section owns a scoped `gsap.matchMedia()` hook anchored to the section `ref` with `data-motion-scope="self"`, separating layout placement, clip mask, inner parallax/zoom (`[data-visual-parallax]`, `[data-visual-zoom]`), and typography onto distinct DOM wrappers, with automatic cleanup on unmount and immediate static fallback under reduced motion. `motion.css` scopes `[data-motion-scope="self"] .figure__img` back to `translate: none; scale: 1` so gallery images inside custom sections never collide with `useImmersiveMotion`. Never add a second scroll/Lenis loop.

---

## 8. Page Blueprints (RHYTHM 3)

Every page uses `<PageShell>` (skip link to `#main`, `Header`, `<main id="main" tabIndex={-1}>`, `Footer`) and sets a
unique `<title>` and `<meta name="description">` via React 19 head hoisting.

### Home (`/`)

Four main bands plus the colophon footer, each with a distinct spatial composition (no two adjacent bands share a layout):

1. **Approved Phase 2.3 hero with Phase 2.5 masthead & optical balance.** The owner approved the Phase 2 typographic direction and the Phase 2.3 hero illustrations and composition. Place the two-part Newsreader
   headline in the initial viewport with an italic closing phrase, warm ivory paper and the existing bottom-left
   blush gradient, lifted optically (`--hero-optical-lift: 4.5vh` on desktop/tablet, `5.5vh` on mobile) via bottom margin so it balances the weight of the bottom corner illustrations. The global masthead uses edge-aligned responsive padding (`16–20px` mobile, `18–24px` tablet/desktop)
   with the IBM Plex Sans wordmark, uppercase `WORK`, `ABOUT`, and the `"GET IN TOUCH"` CTA (collapsed into the mobile Menu drawer below `640px`). Selected Work begins at the exact hero fold with zero initial-viewport intrusion.
   The headline settles over 650ms and rests immediately under reduced motion.
   Frame the lower left with a camera and wrist strap over a printed magazine, swatch fan and open planning
   notebook. A pencil crosses the gutter and a curled strip of film brings the eye back across the paper.
   On the right, a glass of iced matcha sits beside an open envelope. A phone feed, reporting microphone and
   folded retail carton rise behind it. Use the small MiMu profile mark from the owner's campaign image on
   the cup. The carton is an unbranded illustration. Keep matcha green local to the drink.
   Give each drawing a heavier silhouette and finer interior marks for materials such as wire mesh, print
   stipple and page edges. Use warm paper, flat blush and peach washes and asymmetrical overlaps.
   Start each side at 30vw on desktop and constrain its height in short windows. At 640px and below,
   recompose the camera, swatches and film opposite the cup, microphone and envelope at larger relative scales.
   Keep the drawings decorative and clear of the masthead, headline and fold.
   The headline leads. Start assembling objects 320ms later, back to front, with a 75ms stagger.
   Fine mouse input moves foreground objects slightly farther than paper in the back. Objects rest between
   inputs. As Selected Work enters, move both drawings outward and down and fade them with scroll progress.
   Scrolling back restores both. Reduced motion uses the complete, static drawings.
   Match the blush and ivory across the fold directly into Selected Work.

2. **Selected Work (Phase 5.6 spacing, left-aligned CTAs, & ~80% viewport reveals, `data-motion-scope="self"`):**
   - Begins at the exact hero fold, continuing the Hero's exact bottom-left Blush Pink radial wash (`radial-gradient(ellipse 72vw 48vh at top left, #f2bccb88, transparent), var(--color-bg)`) with zero dividing border, zero gap, and `< 2` RGB channel delta across the fold seam.
   - Uses a wide desktop editorial shell (`width: min(88vw, 1440px)` on `>= 1024px`) with generous Hero-to-Selected-Work breathing room (`padding-block: clamp(5rem, 12.5vw, 12.5rem) clamp(3.5rem, 5.5vw, 5rem)` — `~180px` at `1440px`, `80px` at `390px`) and consistent inter-project spacing (`gap: clamp(3.5rem, 7.5vw, 7.5rem)` — `108px` at `1440px`, `56px` at `390px`).
   - Header: oversized Newsreader `<h2>` (`Selected <em>work</em>`) paired with one right-aligned unboxed editorial text action (`"Explore all projects"` -> `/work`, no count, no bottom header rule).
   - **Mandatory authentic imagery on Home:** Every featured project on the homepage MUST display authentic photography or original project artwork (`Boolean(project?.cover?.src) && !project.textLed`). Projects without imagery (including `Hunterstarr`) are excluded from Home Selected Work while remaining accessible in `/work` and `/work/:slug`. Never substitute photography with metric boxes, colored rectangles, or text-only spreads on Home. Homepage `<ProjectVisual>` frames decode eagerly (`loading="eager"`) ahead of scroll reveals.
   - In `import.meta.env.DEV`, when local draft preview is active and candidate photos have not yet been authorized, `SelectedWork` renders a one-time `"Enable local review photos"` control that persists `nanza_dev_candidate_media` across navigation, reloads, and restarts without requiring `?media=1`.
   - **Common two-column editorial grid & left-aligned CTAs (`>= 1024px`):** All three spreads share identical outer alignment rails (`repeat(2, minmax(0, 1fr))`) and a generous central gutter (`column-gap: clamp(3rem, 5vw, 5rem)`), top-aligned (`align-items: start`, `-0.06em` Newsreader optical cap-height offset), with three structured visual groups (**Identity**, **Contribution**, **Action**). **Rejected Phase 5.5 pattern:** outer-edge right-aligned CTAs on image-left spreads are explicitly rejected; `"Explore project"` is always left-aligned (`justify-content: flex-start`) with the left edge of its own text column across **Alfamart** (image left, text right), **MiMu** (text left, image right), and **IKOM Channel** (image left, text right).
   - Interactive affordance: projects with real case studies (`hasCaseStudy(project)`) expose one semantic `<Link>` inside `<h3>` with a stretched `::after` hit area; hover/focus highlights the `"Explore project"` action and gently scales media without turning headings rose.
   - Motion (`useSelectedWorkMotion`, `useDisciplinesMotion`): restrained `once: true` `ScrollTrigger` component reveals (`opacity: 0 -> 1`, `y: 18/22 -> 0`, `0.56–0.62s`) firing at an adaptive ~80% viewport visibility threshold (`getRevealStart`, clamped for tall mobile blocks), never re-hiding on reverse scroll, finishing immediately on fast scroll or keyboard `focusin`, and resting opaque under `prefers-reduced-motion: reduce`.

3. **Creative Disciplines (`#disciplines`, 40 / 25 / 35 three-region canvas-native spread, `data-motion-scope="self"`):**
   - Sits directly on the continuous Warm Ivory (`#fff9f5`) canvas with zero pink preview box, zero rectangular borders, zero row dividers, and zero eyebrow label.
   - Newsreader `<h2>` (`"Explore by <em>focus</em>"`).
   - Desktop (`>= 1024px`) **40 / 25 / 35** horizontal composition inside `min(88vw, 1440px)` (`.focus-section__grid` `40fr / 60fr` containing `.focus-panel` `25fr / 35fr`, `min-height: 16rem`):
     - **Left (40%):** Four large interactive Newsreader `<button type="button" aria-pressed>` controls (**Branding**, **Content**, **Marketing**, **Campaigns**) where `.is-active` uses Functional Rose (`#85374e`), italic emphasis, and a controlled `12px` horizontal shift on fine-pointer desktop, updating on mouse hover, keyboard focus, or touch tap without navigating unexpectedly on first tap.
     - **Center (25%):** Individual scaled hero artwork object (`Swatches`, `Camera`, `Phone`, or `Microphone` via `DisciplineIllustration.jsx` at `clamp(11.5rem, 15.5vw, 14rem)` height) centered with breathing room directly on Warm Ivory.
     - **Right (35%, `aria-live="polite"`):** Contextual discipline summary, `"In practice:"` case study link, and explicit unboxed `"Explore <focus> projects"` text action to `/work?discipline=<id>`.
   - Recomposes cleanly on tablet (`768px–1023px`, 2-column `5fr / 7fr`) and mobile (`< 768px`, single-column stack).

4. **Contact Band (`#contact`, `data-motion-scope="self"`):**
   - Warm Ivory ground with a subtle bottom-right peach-to-blush corner wash echoing the Hero. Oversized Newsreader closing statement (`Have a role or project <em>in mind?</em>`), large `mailto:` address link, primary `"Email Nazwa"` button, secondary `"Copy email"` button with `aria-live="polite"` feedback, and right-column direct channels (`LinkedIn`, `Instagram`, `Resume (PDF)`).

5. **Footer (editorial colophon):**
   - Top colophon split (`Nazwa Az Zahra` + role left; inline navigation, external channels, email, and copy control right) and bottom row (`© <year> Nazwa Az Zahra`, dev-only review mode + candidate photo toggles in `import.meta.env.DEV` defaulting to the 9-project draft set with persistent `localStorage` state, and `"Back to top"` anchor).

### Work (`/work`)

- **Header band (`data-motion-scope="self"`):** Top-left blush wash, oversized Newsreader `<h1>` (`Work`), single factual lead sentence, wrapping discipline filter buttons (`All`, plus active disciplines) with `aria-pressed`, and tabular count (`N projects`).
- **Editorial archive (`.work-grid`, GSAP Flip via `useArchiveMotion`):**
  - Featured / media-bearing entries compose as alternating `7/5` and `5/7` wide spreads; secondary entries compose in `6-col` asymmetric pairs using `<ProjectVisual>` editorial plates or authentic photos; `textLed` entries (`hunterstarr`, `family-health-communication`) render as full-width tonal broadsheet folios with zero empty image frames.

### Case Study (`/work/:slug`)

Only reachable for projects that have real `story.approach` or `story.execution` prose. Unknown slugs or summary-only slugs render `NotFound`.

- **Header band (`data-motion-scope="self"`):** Tonal top-right wash matched to `projectArtDirection`, `"Back to all work"` link, discipline list, organization kicker, oversized Newsreader `<h1>`, standfirst `summary`, and hairline credits strip (`Organization`, `Role`, optional `Year`/`Duration`/`Team`/`Tools`).
- **Cover vs text-led visual anchor:**
  - Projects with an image render a framed `<ProjectVisual>` cover (`loading="eager"`, `fetchPriority="high"`).
  - Image-less projects omit the cover slot completely and promote either a single-render `MetricRow` (`Reported figures`) or an italic Newsreader `Objective` callout directly under the credits strip.
- **Deduplicated narrative stages:** Suppresses `context` when identical to `project.summary`, renders `MetricRow` at most once (either in the hero results band or inside `Outcome`, never both), and renders `GalleryBlock` (`Documentation`) and `Project links` when populated.
- **End navigation:** Adjacent previous/next case study cards on `--color-surface` with `"Back to all work"` archive fallback.

### About (`/about`)

- **Opening split (7/5):** `<h1>` (`About`), factual standfirst, and bio paragraphs (`max-width: 62ch`) alongside a
  `4:5` portrait `<Figure>`.
- **Experience & Education:** Clean ruled rows with tabular dates, role/degree, and organization from `experience.js`
  and `education.js` (sourced strictly from `public/Resume.pdf`). Hide either section completely if its array is empty.
- **Strengths & Tools:** Plain two-column typographic lists (core strengths and software tools as text, no logo grid
  and no progress bars).
- **Action & Contact:** `"Download resume (PDF)"` plus the Contact band.

### Not Found (`*`)

- Editorial frame with `404` (`--text-display`, tabular numerals), `<h1>` (`Page not found`), one concise sentence,
  and links to Home (`/`) and Work (`/work`).

---

## 9. Image & Placeholder Rules

For future About and professional profile work, use the supplied `public/images/nazwa-formal-portrait.png` at its native 817:1075 aspect ratio. Preserve the original facial appearance.

- **Supported aspect ratios:** `16:9`, `4:3`, `3:2`, `1:1`, `4:5`.
- **Format & target dimensions** (WebP or AVIF preferred, JPEG fallback):

| Slot | Ratio | Target Size (px) | Loading |
|---|---|---|---|
| Case study hero cover | `16:9` | `2400x1350` (min `1600x900`) | `loading="eager"`, `fetchPriority="high"` |
| Project list thumbnail | `4:3` | `1600x1200` (min `1200x900`) | `loading="lazy"` |
| Editorial / gallery frame | `3:2` | `1800x1200` | `loading="lazy"` |
| Portrait / vertical social frame | `4:5` | `1200x1500` | `loading="lazy"` |
| Square social asset | `1:1` | `1200x1200` | `loading="lazy"` |
| Social preview (`public/images/og.jpg`) | ~`1.91:1` | `1200x630` | Metadata only |

- **`<Figure>` contract:**
  - Every image renders inside `<Figure>` with an explicit CSS `aspect-ratio` matching its declared ratio (and `width` /
    `height` attributes when known) so layout shift is zero (`CLS = 0`).
  - Images use `object-fit: cover; width: 100%; height: 100%; display: block;` inside an `overflow: hidden` frame with
    `border-radius: var(--radius-none)`.
- **Typographic cover / missing-image placeholder:**
  - When `src` is omitted or an image fails to load (`onError`), `<Figure>` renders a recessed `--color-surface` frame
    bordered by `1px solid var(--color-rule)` displaying clean editorial slot metadata (for example: index/title or
    slot name + `4:3 / 1600x1200`) in `--text-label` / `--color-muted`.
  - Never display broken image icons, generic stock photos, or AI-generated mockups/portraits.

---

## 10. Hard Visual Bans

For copy, buzzword, and content-truth bans, see `AGENTS.md §7` and `AGENTS.md §9`. Visually, do not introduce:

- Glassmorphism (`backdrop-filter`), mesh gradients,
  gradient blobs, neon glows, or gradient text.
- Card, button, navbar, or modal shadows (`box-shadow` is allowed only as `box-shadow: none`).
- Dark mode toggles, `data-theme` attributes, or inverted palettes.
- AOS, scroll-jacking, typewriter hero text, or pulsing decorative dots. GSAP ScrollTrigger
  and Lenis are allowed only under §7.
- FontAwesome CDN, Lucide icon walls, emoji as UI icons, or icon-in-circle feature grids.
- Pill-shaped cards, eyebrow capsule badges above headlines, tool-logo image walls, or skill-percentage bars.
- Centered-everything layouts or identical 3-column card grids repeated across sections.

---

## 11. Personal Brand Identity & Favicon (Phase 7B)

- **Approved mark:** The `N.` rounded-square coral gradient mark (`public/images/favicon.png`, `public/favicon.ico`, `public/apple-touch-icon.png`) is used verbatim from `nanza-N-brand-assets.zip`. Never regenerate, recolor, or replace it with typography or CSS approximations.
- **Navbar:** Rendered at `36px × 36px` on desktop (`>= 640px`) and `30px × 30px` on mobile (`< 640px`) immediately to the left of the `Nazwa Az Zahra` wordmark with an `11px` gap, sharing the single homepage `<Link>` tab stop (`alt=""`). No extra glass surface, border, shadow, or animation wrapper.
- **Footer:** Rendered at `42px × 42px` on desktop (`>= 640px`) and `34px × 34px` on mobile (`< 640px`) alongside the `Nazwa Az Zahra` footer wordmark (`0.75rem` gap), without altering the living fur engine.
- **Browser identity:** `index.html` declares `/images/favicon.png` (`type="image/png"`), `/favicon.ico` (`sizes="any"`), and `/apple-touch-icon.png` (`rel="apple-touch-icon"`).

## 12. Production Header & Asset Delivery (Phase 8)

- **Zero external runtime CSS/JS CDNs:** Removed the `cdn.tailwindcss.com` Play CDN script and inline `tailwind.config` from `index.html`; `Header.jsx` and `Header.css` now render the exact approved floating glass capsule navbar, dark CTA pill, and mobile drawer using bundled vanilla CSS with identical typography, spacing, colors, and transitions.
- **Security & static caching headers:** `vercel.json` and `public/_headers` enforce strict `Content-Security-Policy` (`script-src 'self'`, `object-src 'none'`, `frame-ancestors 'none'`), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, HSTS, and immutable caching for hashed `/assets/*`.
