# Phase 8.1 owner review — Final MVP release blocker resolution

Resolved all production content parity, contact navigation, and public asset blockers on `dev` from `b8bb2ab`:

- **Finalized owner working-tree changes:** Committed all 11 owner-modified files plus `src/components/layout/PageShell.css` without altering visual/interaction decisions, and removed confirmed unused `public/images/footer/paper-grain.png` and legacy `public/images/foto-nazwa.jpeg`.
- **Production content & image parity:** Promoted all 9 project records (`alfamart`, `mimu`, `hunterstarr`, `ikom-channel`, `opsy-store`, `mealth-wellness`, `kpm-telkom`, `sdgs-renewable-energy`, `family-health-communication`) with `published: true`, synchronized `about.js`, `capabilities.js`, `education.js`, `experience.js`, and `src/lib/projectArtDirection.js`, and copied the 6 approved cover images into `public/images/projects/<slug>/` (preserving `mimu.jpg` untouched).
- **Contact navigation (`Footer.jsx`, `Header.jsx`):** Added `id="contact"` to the visible Living Fur Footer (`<footer>`) and updated `GET IN TOUCH` to target `${pathname}#contact` and scroll directly to `#contact` on every route.
- **Public asset cleanup (`public/Resume.pdf`):** Stripped legacy Word document title metadata (`CT-ATS Nazwa Az Zahra.docx`) while preserving all 2 pages and visible text identically.

# Phase 8 owner review — MVP release candidate, security audit & production readiness

Completed production-readiness hardening, security review, public documentation, and release verification on `dev`, preserving all owner in-progress working tree edits untouched.

### 1. Summary of Phase 8 changes

- **Missing Living Fur runtime files tracked (`src/components/layout/living-fur/{furAudio.js,furPalette.js,useLivingFurEngine.js}`, `public/images/footer/fur-blush.webp`):**
  - Committed the required Living Fur Footer runtime module and artwork already imported by `Footer.jsx` so clean checkouts build cleanly.
- **Tailwind Play CDN removed with 1:1 vanilla CSS parity (`index.html`, `src/components/layout/Header.jsx`, `src/components/layout/Header.css`, `src/styles/base.css`):**
  - Eliminated the runtime `cdn.tailwindcss.com` script and inline Tailwind config, migrating `Header.jsx` classes into `Header.css` (`0` computed style/bounding-box diffs vs pre-removal baseline).
  - Added `overflow-x: clip` on `body` and Open Graph / Twitter metadata (`og:site_name`, `twitter:title`, `twitter:description`).
- **Frontend URL & dev-middleware hardening (`src/lib/safeUrl.js`, `src/components/blocks/VideoBlock.jsx`, `src/components/blocks/DeckBlock.jsx`, `src/pages/CaseStudy.jsx`, `src/components/layout/Footer.jsx`, `src/components/ui/Button.jsx`, `src/components/ui/TextLink.jsx`, `vite.config.js`):**
  - Added `getSafeHref` / `isSafeHref` scheme validation (`https:`, `http:`, `mailto:`, single-slash relative paths) for dynamic links and document decks; tightened `VideoBlock` to exact `https:` host allowlists, validated video IDs, canonical `youtube-nocookie.com` / `player.vimeo.com` embeds, and `referrerPolicy="strict-origin-when-cross-origin"`; upgraded external links to `rel="noopener noreferrer"`.
  - Hardened Vite dev-only middleware (`protectStagingAndDrafts`): `400` on malformed URI encoding, `405` on non-GET/HEAD requests, symlink-safe `lstatSync().isFile()` and `reviewRoot` boundary check, `X-Content-Type-Options: nosniff`, and expanded `server.fs.deny`.
- **Deployment security headers, crawler rules & dependency audit (`vercel.json`, `public/_headers`, `public/robots.txt`, removed `public/sitemap.xml`, `package-lock.json`, `.gitignore`):**
  - Configured strict CSP (`script-src 'self'`), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, HSTS, and immutable `/assets/*` caching for both Vercel and Cloudflare Pages.
  - Blocked `/preview`, `/production`, and `/prototype/` in `public/robots.txt`, removed placeholder `https://example.com` `public/sitemap.xml`, updated `.gitignore` to exclude private content-pack/brand-asset staging and secret patterns, and updated `vite` (`8.4.3`) / `source-map-js` (`1.2.2`) so `npm audit` and `npm audit --omit=dev` both report `0` vulnerabilities.
- **Public documentation (`README.md`, `DESIGN.md`, `PLACEHOLDERS.md`, `HANDOFF.md`):**
  - Rewrote `README.md` with the approved `N.` brand mark, verified stack badges, architecture, local setup, and Vercel + Cloudflare Pages deployment instructions.

### 2. Verification summary & remaining owner blockers

- **Lint, build & audit:** `npm run lint` (`0` warnings, `0` errors across `95` files), `npm run build` (`130` modules), `npm audit` (`0` vulnerabilities), `dist/` leak scan (`0` matches), `AGENTS.md §11` slop scan (`0` matches).
- **Browser, CSP, responsive & Living Fur performance QA:**
  - `0` CSP violations, `0` third-party network requests, `0` console/page/request errors across Chromium (`360×800` to `1920×1080`) and Edge (`1280×800`); `headerParity` `0` diffs; Living Fur Footer averaged `16.67ms` frame pacing on scroll/idle (`18.81ms` interactive) and paused cleanly offscreen (`offscreenPaused: true`); reduced-motion fallback verified.
- **Release blockers requiring owner decision before public launch:**
  1. Promote approved project drafts (`src/content/projects/_drafts/*.js`, currently `published: false`) and owner-approved imagery (`Nazwa-Website-Content-Pack/assets/review/`, currently `owner_review_required`) — production currently shows only 1 project (`MiMu`) on Home and 0 case study pages.
  2. Restore `<ContactBlock />` on `Home.jsx` / `About.jsx` or update navbar `/#contact` and `/about#contact` targets (owner uncommitted edit currently comments out `<ContactBlock />`).
  3. Confirm public `Resume.pdf` metadata/content, MiMu official title (`CBO` vs `CEO`), canonical production domain, and `1200×630` `og:image`.

# Phase 7B owner review

Integrated the approved **N.** personal brand identity and favicon assets across `Header`, `Footer`, and `index.html` on `dev`.

### 1. Summary of Phase 7B changes

- **Approved brand assets extracted (`public/images/favicon.png`, `public/favicon.ico`, `public/apple-touch-icon.png`):**
  - Extracted the final approved `N.` rounded-square coral gradient brand mark directly from `nanza-N-brand-assets.zip` without modification.
- **Global navbar integration (`src/components/layout/Header.jsx`, `src/components/layout/Header.css`):**
  - Added `/images/favicon.png` immediately to the left of the `Nazwa Az Zahra` wordmark inside the existing homepage `<Link>`, sharing one tab stop (`alt=""`, explicit `width={36}` `height={36}`, `decoding="async"`).
  - Sized at `36px × 36px` on desktop (`>= 640px`) and `30px × 30px` on mobile (`< 640px`) with an `11px` horizontal gap, preserving the floating glass capsule, typography, and height.
- **Footer integration (`src/components/layout/Footer.jsx`, `src/components/layout/Footer.css`):**
  - Added `/images/favicon.png` immediately to the left of the `Nazwa Az Zahra` footer wordmark (`42px × 42px` on desktop, `34px × 34px` on mobile, `0.75rem` gap) without modifying the living fur rendering engine.
- **Browser and device identity (`index.html`):**
  - Declared `/images/favicon.png` (`type="image/png"`), `/favicon.ico` (`sizes="any"`), and `/apple-touch-icon.png` (`rel="apple-touch-icon"`).

### 2. Verification

- **Lint & build:** `npm.cmd run lint` (`0` warnings, `0` errors across `94` files), `npm.cmd run build` (`129` modules, `vite build` succeeded in `489ms`).
- **Browser automation:** Playwright is not installed in the local workspace; visual/browser verification was not executed in this session.

# Phase 5.6 owner review

Applied the narrowly scoped spacing, left-aligned CTA, and ~80% viewport scroll-reveal refinements on `dev` from `509857c`, keeping Hero, Navbar, project selection/content/imagery, Explore by focus layout, Contact, Footer, Work archive, CaseStudy, About, and production isolation untouched.

*(Media-enabled desktop `1440×900`, `1680×950`, mobile `390×844`, spread captures, and scroll recording were inspected locally in gitignored `screenshots/local-private/phase-5.6/` and remain excluded from Git.)*

### 1. Summary of Phase 5.6 changes

- **Hero-to-Selected-Work & inter-project spacing (`src/components/sections/SelectedWork.css`):**
  - Increased `.selected-work` top padding to `clamp(5rem, 12.5vw, 12.5rem)` (`180px` at `1440px`, `80px` at `390px`), giving the Hero composition room to conclude before Selected Work begins while preserving the continuous fold wash.
  - Standardized `.selected-work__spreads` vertical gap to `clamp(3.5rem, 7.5vw, 7.5rem)` (`108px` at `1440px`, `56px` at `390px`).
- **Left-aligned `Explore project` CTAs (`src/components/sections/SelectedWork.css`):**
  - Removed the Phase 5.5 right-aligned CTA override on image-left spreads so **Alfamart**, **MiMu**, and **IKOM Channel** all left-align `"Explore project"` with their own text column (`ctaLeftDeltaFromCopy: 0`), with refined internal spacing (`Alfamart` CTA sits `+5px` from image bottom at `1440px`).
- **Adaptive ~80% viewport scroll reveals & eager image decoding (`src/components/sections/useSelectedWorkMotion.js`, `src/components/sections/useDisciplinesMotion.js`, `src/components/ui/ProjectVisual.jsx`, `src/components/sections/SelectedWork.jsx`):**
  - Added `eager` image loading to homepage `ProjectVisual` instances so all three images decode ahead of reveal timing.
  - Replaced scrub-based first-spread motion with coherent `once: true` component reveals (`opacity: 0 -> 1`, `y: 18/22 -> 0`, `0.56–0.62s`) for Selected Work header, Alfamart, MiMu, IKOM Channel, and Explore by focus, firing at an adaptive ~80% visibility threshold (`getRevealStart`, clamped for tall mobile viewports), never re-hiding on reverse scroll, completing cleanly on fast scroll or `focusin`, and resting static under `prefers-reduced-motion: reduce`.

### 2. Exact modified files

- **Modified:** `src/components/sections/SelectedWork.css`, `src/components/sections/SelectedWork.jsx`, `src/components/ui/ProjectVisual.jsx`, `src/components/sections/useSelectedWorkMotion.js`, `src/components/sections/useDisciplinesMotion.js`, `DESIGN.md`, `HANDOFF.md`.
- **Frozen (verified untouched):** `Hero.*`, `Header.*`, `artwork/*`, `Capabilities.jsx`, `Capabilities.css`, `DisciplineIllustration.jsx`, `ContactBlock.*`, `Footer.*`, `Work.*`, `CaseStudy.*`, `About.*`, `src/content/*`, `public/images/*`, `package.json`, `vite.config.js`.

### 3. Verification & Hero freeze evidence

- **Lint & build:** `npm.cmd run lint` (`0` warnings, `0` errors across `91` files), `npm.cmd run build` (`128` modules, `vite build` succeeded), `DIST_LEAK: 0`.
- **Media-enabled local dev (`1440×900`, `1680×950`, `390×844`):**
  - Spacing measured `180px` Hero-to-Selected-Work padding and `108px` inter-project gaps at `1440×900` (`80px` and `56px` at `390×844`).
  - All 3 CTAs measured `ctaLeftDeltaFromCopy: 0` with `topDeltaPx: -3` and native aspect ratios (`1800×1431`, `800×450`, `723×379`).
  - Fast scroll to bottom + reverse scroll to top kept `headerOpacity: 1`, `spreadOpacities: ['1', '1', '1']`, and `focusOpacity: 1`.
  - `prefers-reduced-motion: reduce` set `actionTransition: 1e-05s` and full opacity; `wide1680Overflow: false`, `mobile390Overflow: false`, `0` console/page errors.
- **Production `vite preview` (`360×800`, `390×844`, `768×1024`, `1280×800`, `1440×900`, `1920×1080`):**
  - Hero freeze verified (`headerHeight: 72`, `heroBottom === viewportHeight`, `selectedWorkTop === viewportHeight`, `overflowX: false`, `0` console/page errors).

# Phase 5.5 owner review

Refined Selected Work grid alignment and Explore by focus spatial balance on `dev` from `dbe6f02`, preserving all content, typography, palette, authentic imagery, and approved Hero/Navbar/Contact/Footer/Work/CaseStudy/About sections untouched.

*(Media-enabled desktop `1440×900`, `1680×950`, mobile `390×844`, and individual spread/focus captures were inspected locally in gitignored `screenshots/local-private/phase-5.5/` and remain excluded from Git.)*

### 1. Summary of Phase 5.5 changes

- **Common two-column editorial grid & outer-edge CTA alignment (`src/components/sections/SelectedWork.css`):**
  - Replaced per-project column ratios and inward `.spread__copy` offsets with a shared `repeat(2, minmax(0, 1fr))` editorial grid and `clamp(3rem, 5vw, 5rem)` central gutter (`72px` at `1440px`), aligning `Alfamart`, `MiMu`, and `IKOM Channel` to identical outer rails (`86px` left, `1354px` right) and equal `598px` columns.
  - Maintained alternating layout (`Alfamart` visual-left, `MiMu` visual-right, `IKOM Channel` visual-left) with `-3px` top cap-height alignment and native image proportions (`1800×1431`, `800×450`, `723×379`).
  - Aligned `"Explore project"` toward the outer edge on desktop (`right-rail` on image-left spreads, `left-rail` on image-right spreads) and left-aligned on `< 1024px`.
- **Three-region Explore by focus layout (`src/components/sections/Capabilities.css`):**
  - Recomposed desktop (`>= 1024px`) into a `40 / 25 / 35` horizontal three-column editorial layout (`40fr / 60fr` outer split containing `25fr / 35fr` inside `.focus-panel`): focus buttons left (`487px`), centered hero illustration in the middle (`283px`), and supporting summary + `"In practice:"` + `"Explore <focus> projects"` right (`396px`), with a stable `256px` panel height across all 4 states.
  - Recomposes cleanly on tablet (`768px–1023px`, 2-column `5fr / 7fr`) and mobile (`< 768px`, single-column stack).

### 2. Exact modified files

- **Modified:** `src/components/sections/SelectedWork.css`, `src/components/sections/Capabilities.css`, `DESIGN.md`, `HANDOFF.md`.
- **Frozen (verified untouched):** `Hero.*`, `Header.*`, `artwork/*`, `SelectedWork.jsx`, `Capabilities.jsx`, `DisciplineIllustration.jsx`, `ContactBlock.*`, `Footer.*`, `Work.*`, `CaseStudy.*`, `About.*`, `src/content/*`, `public/images/*`, `package.json`, `vite.config.js`.

### 3. Verification & Hero freeze evidence

- **Lint & build:** `npm.cmd run lint` (`0` warnings, `0` errors across `91` files), `npm.cmd run build` (`128` modules, `vite build` succeeded), `DIST_LEAK: 0`.
- **Media-enabled local dev (`1440×900`, `1680×950`, `390×844`):**
  - `Alfamart` (`598×475`), `MiMu` (`598×336`), and `IKOM Channel` (`598×313`) all loaded cleanly (`imgComplete: true`) on shared `86px`–`1354px` rails with `72px` central gutters, `-3px` top delta, and outer-edge CTA alignment.
  - `Explore by focus` verified `threeHorizontalColumns: true` and `panelHeight: 256` across `Branding`, `Content`, `Marketing`, and `Campaigns`.
  - `wide1680Overflow: false`, `mobile390Overflow: false`, `0` console/page errors.
- **Production `vite preview` (`360×800`, `390×844`, `768×1024`, `1280×800`, `1440×900`, `1920×1080`):**
  - Hero freeze verified (`headerHeight: 72`, `heroBottom === viewportHeight`, `selectedWorkTop === viewportHeight`, `overflowX: false`, `0` console/page errors).

# Phase 5.4 owner review

Enforced mandatory authentic project photography/artwork on the homepage on `dev` from `2fbcf6b`. Removed `Hunterstarr` from Home Selected Work (`featured: false` while preserving all 9 projects in `/work` and `/work/hunterstarr`), removed text-only fallbacks from Home, added a one-time `"Enable local review photos"` authorization button in Selected Work when local candidate media is not yet enabled, and confirmed all three homepage projects (`Alfamart`, `MiMu`, `IKOM Channel`) visibly render their authentic imagery in the browser.

*(Media-enabled homepage desktop/mobile captures and continuous scroll recording were verified locally in gitignored `screenshots/local-private/phase-5.4/` and remain excluded from Git per privacy rules.)*

### 1. Summary of Phase 5.4 changes

- **Homepage featured list (`src/content/projects/_drafts/hunterstarr.js`):**
  - Set `featured: false` so Home displays strictly three image-backed projects in order: **Alfamart**, **MiMu**, **IKOM Channel**, while **Hunterstarr** remains intact in the 9-project `/work` archive and `/work/hunterstarr`.
- **Mandatory image-only Selected Work & one-time media authorization (`src/components/sections/SelectedWork.jsx`, `src/components/sections/SelectedWork.css`, `vite.config.js`):**
  - Filtered Selected Work to `Boolean(project?.cover?.src) && !project.textLed` and removed the text-only fallback branch on Home.
  - Added a dev-only one-time `"Enable local review photos"` control in Selected Work (shown only before local candidate media is enabled; hidden once authorized and stripped from production builds).
  - Updated `vite.config.js` `isLoopbackRequest` to also accept IPv6 loopback host `[::1]`.

### 2. Exact modified files

- **Modified:** `src/content/projects/_drafts/hunterstarr.js`, `src/components/sections/SelectedWork.jsx`, `src/components/sections/SelectedWork.css`, `vite.config.js`, `DESIGN.md`, `HANDOFF.md`.
- **Frozen (verified untouched):** `Hero.*`, `Header.*`, `artwork/*`, `ContactBlock.*`, `Footer.*`, `Work.*`, `CaseStudy.*`, `About.*`, `Capabilities.*`, `DisciplineIllustration.jsx`, `src/content/projects/[!_]*.js`, `public/images/*`, `package.json`.

### 3. Browser, media, & production isolation verification

- **Lint & build:** `npm.cmd run lint` (`0` warnings, `0` errors across `91` files), `npm.cmd run build` (`128` modules, `vite build` succeeded), `DIST_LEAK: 0`.
- **Media-enabled local dev (`http://127.0.0.1:5176/`, zero query params):**
  - Initial load showed `.selected-work__media-auth-btn` (`initialAuthPromptVisible: true`); clicking `"Enable local review photos"` persisted authorization across `/ -> /work -> /work/hunterstarr -> /` and full `page.reload()` (`authPromptGoneAfterEnable: true`).
  - Verified `/work` rendered `9 projects` including `Hunterstarr`, and `/work/hunterstarr` rendered `1` `<h1>` (`Social-first fashion marketing`).
  - Verified Home rendered strictly 3 spreads with `0` text-only spreads, `0` metric boxes, and `Hunterstarr` absent (`hunterstarrOnHome: 0`):
    - **Alfamart** (`/work/alfamart`): `complete: true`, `1800×1431` (rendered `634×504`).
    - **MiMu** (`/work/mimu`): `complete: true`, `800×450` (rendered `729×410`).
    - **IKOM Channel** (`/work/ikom-channel`): `complete: true`, `723×379` (rendered `668×350`).
  - Verified all 3 project links navigated to valid routes (`1` `<h1>` each), `mobile390Overflow: false`, and `0` console/page errors.
- **Production `vite preview` (`http://127.0.0.1:4176/`):**
  - Verified Hero freeze across `360×800`, `390×844`, `768×1024`, `1280×800`, `1440×900`, and `1920×1080` (`headerHeight: 72`, `heroBottom === viewportHeight`, `selectedWorkTop === viewportHeight`, `overflowX: false`, `prodSpreads: 1` for approved `MiMu`, `prodSpreadLinks: 0`, `devAuthNotice: 0`, `folioRects: 0`, `devFooterControls: 0`, `0` console/page errors).

# Phase 5.3 owner review

Refined homepage art direction, spatial balance, and authentic visual presentation on `dev` from `bf7266e`. Removed all oversized metric rectangles, tightened visual-right copy placement (`MiMu`) toward its artwork, converted `Hunterstarr` to a compact text-led editorial spread, replaced repeated outlined `Explore project` buttons with unboxed editorial text actions, and removed the pink box behind Creative Disciplines so the reused hero illustrations sit directly on the Warm Ivory canvas. Frozen Hero (`1f47562`), Header, Contact, Footer, Work archive, Case Study template, About page, and production `src/content/projects/` records remain untouched.

[Home desktop 1440 (no candidate media)](screenshots/phase-5.3/home-desktop-1440-full.png) · [Home mobile 390 (no candidate media)](screenshots/phase-5.3/home-mobile-390-full.png) · [MiMu spread](screenshots/phase-5.3/spread-mimu.png) · [Hunterstarr spread](screenshots/phase-5.3/spread-hunterstarr.png) · [Branding focus](screenshots/phase-5.3/disciplines-branding.png) · [Content focus](screenshots/phase-5.3/disciplines-content.png) · [Marketing focus](screenshots/phase-5.3/disciplines-marketing.png) · [Campaigns focus](screenshots/phase-5.3/disciplines-campaigns.png) · [Continuous scroll recording](screenshots/phase-5.3/home-scroll.webm)

*(Note: full media-enabled captures with Alfamart and IKOM Channel candidate photographs were inspected locally in gitignored `screenshots/local-private/phase-5.3/` and remain excluded from Git.)*

### 1. Summary of Phase 5.3 changes

- **Eliminated metric rectangles (`SelectedWork.jsx`, `SelectedWork.css`, `src/content/_drafts/artDirection.js`, `src/lib/projectArtDirection.js`):**
  - Removed `hideWhenFolio` and stopped rendering `<ProjectVisual minimal>` colored metric boxes when a project lacks an image or candidate media is off.
  - Image-less projects (`Hunterstarr`, plus `Alfamart` / `IKOM Channel` when candidate media is off, and production image-less entries) now render as compact, two-column `.spread--text-led` compositions directly on Warm Ivory.
- **Spatial composition, visual gutter & per-project art direction (`SelectedWork.css`, `SelectedWork.jsx`, `useSelectedWorkMotion.js`):**
  - Applied deliberate 3-group spacing inside `.spread__copy` (`10px` heading-to-role, `6px` role-to-date, `24–30px` identity-to-description, `18px` between paragraphs, `24–30px` description-to-achievements, `24–36px` to action).
  - **Alfamart (`6 / 5.5` visual-left):** Authentic Instagram recruitment feed (`1800×1431`, rendered `634×504`, `topDeltaPx: -3`, `bottomDeltaPx: 6`, `gutterPx: 52`).
  - **MiMu (`4.8 / 7.2` visual-right):** Positioned left-aligned copy inward via `justify-self: end` directly beside the `52px` visual gutter (`800×450`, rendered `729×410`, `topDeltaPx: -3`, `bottomDeltaPx: 26`, `gutterPx: 52`), with `"1st Faculty Funding Award"` styled as an inline editorial distinction.
  - **Hunterstarr (`4.2 / 7.8` compact text-led):** `392px` tall (shorter than image-led spreads) with `5.2M+` (`Views on the highest-performing content item`) integrated inside `.spread__contribution`.
  - **IKOM Channel (`6.6 / 5.4` visual-left):** Authentic reporting photograph (`723×379`, rendered `668×350`, `topDeltaPx: -3`, `gutterPx: 52`) keeping lower-third and ticker captions unclipped, paired with `100K+` views and `1.5M+` impressions.
- **Editorial text actions & controlled hover feedback (`SelectedWork.css`):**
  - Replaced outlined `.home-action` buttons with unboxed Functional Rose text actions revealing a `1.5px` bottom rule and shifting to Dark Ink on hover/focus; removed rose hover color on project `<h3>` titles so attention flows to the intended action and subtle `1.022` image zoom.
- **Canvas-native Creative Disciplines (`Capabilities.css`):**
  - Removed the `.focus-panel` pink background and padding, scaled hero artwork objects directly on Warm Ivory (`svgHeight: 232px`, `panelHeight: 414px` across all 4 states), removed the horizontal dash `::before` marker, and marked `.is-active` with Functional Rose, italic type, and a `12px` fine-pointer shift.

### 2. Exact modified & added files

- **Added:** `screenshots/phase-5.3/{home-desktop-1440-full,home-mobile-390-full,spread-mimu,spread-hunterstarr,disciplines-branding,disciplines-content,disciplines-marketing,disciplines-campaigns}.png`, `screenshots/phase-5.3/home-scroll.webm`.
- **Modified:** `src/content/_drafts/artDirection.js`, `src/lib/projectArtDirection.js`, `src/components/sections/SelectedWork.jsx`, `src/components/sections/SelectedWork.css`, `src/components/sections/useSelectedWorkMotion.js`, `src/components/sections/Capabilities.css`, `DESIGN.md`, `HANDOFF.md`.
- **Frozen (verified untouched):** `Hero.*`, `Header.*`, `artwork/*`, `ContactBlock.*`, `Footer.*`, `Work.*`, `CaseStudy.*`, `About.*`, `src/content/projects/[!_]*.js`, `public/images/*`, `package.json`.

### 3. Verification, isolation & Anti-Slop Delivery Gate evidence

- **Lint & build:** `npm.cmd run lint` (`0` warnings, `0` errors across `91` files), `npm.cmd run build` (`128` modules, `vite build` succeeded).
- **Slop & production leak scans:** `AGENTS.md §11` scan returned `EM_DASH: 0`, `BANNED: 0`, `LEGACY: 0`, `DEAD_LINKS_TODO: 0`, `SHADOW_COUNT: 2` (`box-shadow: none` in `Header.css`), and `DIST_LEAK: 0`.
- **Media-enabled local dev QA (`1440×900`, `1680×950`, `390×844`):**
  - Persistent candidate media toggle survived `/ -> /work -> /` navigation and full page reloads.
  - `Alfamart` (`1800×1431`), `MiMu` (`800×450`), and `IKOM Channel` (`723×379`) loaded cleanly at native aspect ratios with `0` console/page errors and `overflowX: false` across desktop (`1440`, `1680`) and mobile (`390`).
  - Default no-media dev & production builds confirmed `metricRectCount: 0` and `focusPanelBg: rgba(0, 0, 0, 0)`.
- **Production Hero freeze (`vite preview`, 6 viewports):** `headerHeight: 72`, `heroBottom === viewportHeight`, `selectedWorkTop === viewportHeight`, `overflowX: false`, `prodSpreads: 3`, `prodSpreadLinks: 0`, `metricRectCount: 0`, `devFooterControls: 0` across `360×800`, `390×844`, `768×1024`, `1280×800`, `1440×900`, and `1920×1080`.
- **Routes, keyboard & reduced motion:** `/work/alfamart`, `/work/mimu`, `/work/hunterstarr`, `/work/ikom-channel` each rendered `1` `<h1>`; `Tab` traversal hit 1 stop per spread; `prefers-reduced-motion: reduce` set transitions to `1e-05s` with full opacity.
- **Anti-Slop Delivery Gate (`during`, dial `ENERGY 3 / RHYTHM 3 / MOTION 2`):** PASS across Hard Gate (`R-02`/`R-03`/`R-17`/`R-25`/`R-26`/`R-32`/`R-35`/`R-38`/`R-39`/`R-40`), Purpose-Gate (`R-01`, `R-06`, `R-19`, `R-22`), Liveliness, and Craftsmanship Locks (`C-1`..`C-5`, `R-05`, `R-11`, `R-15`, `R-16`, `R-20`, `R-29`, `R-30`, `R-31`).
- **Not measured:** Lighthouse scores, Core Web Vitals, physical mobile hardware, Firefox, and Safari.

# Phase 5.2 owner review

Refined homepage editorial composition, project information density, scroll pacing, and Creative Disciplines focus exploration on `dev` from `65329c8`, and fixed the local review workflow so opening localhost immediately shows the 9-project draft set (`Alfamart`, `MiMu`, `Hunterstarr`, `IKOM Channel`) while keeping production isolation intact. Frozen Hero (`1f47562`), Header, Contact, Footer layout, Work archive, Case Study template, About page, and production `src/content/projects/` records remain untouched.

[Home desktop 1440](screenshots/phase-5.2/home-desktop-1440-full.png) · [Home desktop 1680](screenshots/phase-5.2/home-desktop-1680-full.png) · [Home mobile 390](screenshots/phase-5.2/home-mobile-390-full.png) · [Alfamart spread](screenshots/phase-5.2/spread-alfamart.png) · [MiMu spread](screenshots/phase-5.2/spread-mimu.png) · [Hunterstarr spread](screenshots/phase-5.2/spread-hunterstarr.png) · [IKOM Channel spread](screenshots/phase-5.2/spread-ikom.png) · [Branding focus](screenshots/phase-5.2/disciplines-branding.png) · [Content focus](screenshots/phase-5.2/disciplines-content.png) · [Marketing focus](screenshots/phase-5.2/disciplines-marketing.png) · [Campaigns focus](screenshots/phase-5.2/disciplines-campaigns.png) · [Continuous scroll recording](screenshots/phase-5.2/home-scroll.webm)

### 1. Summary of Phase 5.2 changes

- **Default local development review workflow (`src/lib/draftPreview.js`, `src/main.jsx`, `src/components/layout/Footer.jsx`):**
  - Switched dev preview state to `localStorage` (`nanza_dev_content_mode`, defaulting to `'drafts'` in `import.meta.env.DEV`, with `'production'` available via footer toggle, `?drafts=0` / `?mode=production`, or `/production`).
  - Removed the need to keep query parameters in the URL across Home, Work, case study links, and reloads.
  - Kept candidate photos (`nanza_dev_candidate_media`) off by default behind the existing localhost-only `/__local-review-media/` whitelist, toggled persistently from the dev footer bar or `?media=1`.
- **Top-aligned 3-group editorial composition & restored substance (`SelectedWork.jsx`, `SelectedWork.css`, `useSelectedWorkMotion.js`, `src/content/_drafts/artDirection.js`, `src/lib/projectArtDirection.js`):**
  - Replaced vertically centered image/copy alignment (`align-items: center`) with top-aligned spreads (`align-items: start` + `-0.06em` optical Newsreader cap-height offset) and unified `y: 16 -> 0` scroll handoff on the first spread.
  - Structured each spread into three visual groups: **Identity** (`h3` Newsreader title, IBM Plex Sans `600` role, subordinate tabular period), **Contribution** (2 concise factual paragraphs totaling 37–44 words per featured project plus 1–2 supported achievements), and **Action** (rose-hairline `"Explore project"` control without persistent underlines or directional arrows).
  - Updated featured spread cadence:
    1. **Alfamart** (`6.2 / 5.8` visual-left): `June – December 2026`, two-person Alfakarir team, employer branding, MagangHub, Alfamart Class/Alfability, 58 branch accounts, `360K+` recruitment post views, `900+` campaign-level registrations.
    2. **MiMu** (`5 / 7` visual-right): `"Building a matcha brand"`, provisional `"Co-Founder · Brand & Marketing"`, `October 2025`, nine-person co-founding, identity/packaging/pop-ups/Market Day, `1st Faculty Funding Award`, unframed `16:9` artwork.
    3. **Hunterstarr** (`5 / 7` open typographic statement): `5.2M+` integrated cleanly opposite `Creative Marketing`, `September 2023 – September 2025`, Instagram/TikTok content and Hypemovement Boxing sponsorship activation.
    4. **IKOM Channel** (`5.2 / 6.8` visual-right): `News Producer`, `December 2023 – November 2025`, reporter/editor coordination, scripting, Kampung Pelangi feature (`100K+` views), `1.5M+` edited-content impressions, Bandung Techno Park reporting.
  - Tightened section padding (`clamp(2.75rem, 5vw, 4.5rem)` top) and inter-spread spacing (`clamp(3.25rem, 5.5vw, 5.25rem)`), widened reading measure (`48ch`), and used `min(88vw, 1440px)` shell on desktop.
- **Creative Disciplines refinement (`DisciplineIllustration.jsx`, `Capabilities.jsx`, `Capabilities.css`, `useDisciplinesMotion.js`):**
  - Added `DisciplineIllustration.jsx` extracting individual objects from the approved hero artwork (`Swatches` for Branding, `Camera` for Content, `Phone` for Marketing, `Microphone` for Campaigns) inside a stable `min-height: 24.5rem` Blush Surface (`--color-surface`) preview panel (`442px` measured height across all 4 states).
  - Added Newsreader `Explore by focus` heading, active Functional Rose indicator dash (`::before`) on `.is-active`, proper capitalization on `"Instagram"`, featured case-study spotlights for every focus, and restrained GSAP illustration + body transitions on focus change.

### 2. Visual judgment & self-review notes

- Inspected all 11 committed screenshots plus private local candidate-photo captures (`screenshots/local-private/phase-5.2/`):
  - First inspection caught lowercase `"instagram"` in the Marketing summary and `Contact` sitting unrevealed when `fullPage: true` captured at `scrollY = 0`; fixed `formatSummary` in `Capabilities.jsx` and equalized `firstVisual`/`firstCopy` handoff offsets in `useSelectedWorkMotion.js`, then re-verified with refreshed captures.
  - In local candidate-photo mode, Alfamart (`1800×1431`) and IKOM Channel (`723×379`) render at exact native proportions with both lower-third and bottom ticker captions (`NAZWA AZ-ZAHRA REPORTER`, `STARTUP HEBAT LAHIR DISINI!`) completely unclipped.

### 3. Exact modified & added files

- **Added:** `src/components/sections/DisciplineIllustration.jsx`, `screenshots/phase-5.2/{home-desktop-1440-full,home-desktop-1680-full,home-mobile-390-full,spread-alfamart,spread-mimu,spread-hunterstarr,spread-ikom,disciplines-branding,disciplines-content,disciplines-marketing,disciplines-campaigns}.png`, `screenshots/phase-5.2/home-scroll.webm`.
- **Modified:** `src/lib/draftPreview.js`, `src/main.jsx`, `src/components/layout/Footer.jsx`, `src/content/_drafts/artDirection.js`, `src/lib/projectArtDirection.js`, `src/components/sections/SelectedWork.jsx`, `src/components/sections/SelectedWork.css`, `src/components/sections/useSelectedWorkMotion.js`, `src/components/ui/ProjectVisual.css`, `src/components/sections/Capabilities.jsx`, `src/components/sections/Capabilities.css`, `src/components/sections/useDisciplinesMotion.js`, `DESIGN.md`, `HANDOFF.md`.
- **Frozen (verified untouched):** `Hero.*`, `Header.*`, `artwork/*`, `ContactBlock.*`, `Footer.css`, `Work.*`, `CaseStudy.*`, `About.*`, `src/content/projects/[!_]*.js`, `public/images/*`, `package.json`.

### 4. Verification, isolation & Anti-Slop Delivery Gate evidence

- **Lint & build:** `npm.cmd run lint` (`0` warnings, `0` errors across `91` files), `npm.cmd run build` (`128` modules, `vite build` succeeded).
- **Slop & production leak scans:** `AGENTS.md §11` scan returned `EM_DASH: 0`, `BANNED: 0`, `LEGACY: 0`, `DEAD_LINKS_TODO: 0`, and `box-shadow` only as `box-shadow: none` (`Header.css`). `dist/` scan for draft/staging/candidate strings returned `DIST_LEAK: 0`.
- **Default local dev review (`http://127.0.0.1:5174/`, zero query params):**
  - Rendered 4 featured projects (`Alfamart`, `Building a matcha brand`, `Hunterstarr`, `IKOM Channel`) with `44`, `43`, `37`, and `40` description words respectively.
  - Clicking each featured spread navigated to `/work/alfamart`, `/work/mimu`, `/work/hunterstarr`, `/work/ikom-channel` (`1` `<h1>` each), and persisted across `page.reload()`. `/work` showed `9 projects`.
  - Footer toggle switched persistently to Production (`Building a matcha brand`, `IKOM Channel`, `Mealth Wellness`, `0` case-study links) across reload, then back to 9 drafts; `Candidate photos: On` persisted across reload and loaded `1800×1431`, `800×450`, and `723×379` images cleanly.
- **Creative Disciplines:** Panel height remained `442px` across `Branding`, `Content`, `Marketing`, and `Campaigns`, with individual SVG artwork (`hasSvg: true`) and valid `/work?discipline=<id>` action links.
- **Production Hero freeze (`vite preview`, 6 viewports):** `headerHeight: 72`, `heroBottom === viewportHeight`, `selectedWorkTop === viewportHeight`, `overflowX: false`, `prodSpreads: 3`, `prodSpreadLinks: 0`, `devFooterControls: 0` across `360×800`, `390×844` (`h1Rect: { top: 296, left: 20, width: 350, height: 160 }`), `768×1024`, `1280×800`, `1440×900`, and `1920×1080`. Wide desktop `1680×950` and mobile `390×844` dev layouts had `overflowX: false`.
- **Keyboard, mobile drawer & reduced motion:** `Tab` visited `Skip to main content -> Nazwa Az Zahra -> Work -> About -> Get in touch -> Explore all projects -> Explore Alfamart project -> Explore Building a matcha brand project -> Explore Hunterstarr project -> Explore IKOM Channel project -> Branding -> Content -> Marketing -> Campaigns -> Hunterstarr -> Explore campaigns projects -> nazraza0408@gmail.com -> Email Nazwa`; mobile `MENU` opened (`aria-expanded="true"`) and closed on `Escape` returning focus to `.menu-toggle`; `prefers-reduced-motion: reduce` set transitions to `1e-05s` with spreads and focus panel at `opacity: 1`. Console/page errors: `0` on dev and preview.
- **Anti-Slop Delivery Gate (`during`, dial `ENERGY 3 / RHYTHM 3 / MOTION 2`):**
  - Block 1 (Hard Gate): PASS (R-02/R-03/R-17/R-18/R-23/R-24/R-25/R-26/R-27/R-32/R-35/R-36/R-38/R-39/R-40).
  - Block 2 (Purpose-Gate): PASS (R-01 mirrored fold wash + rose hairline actions; R-06 Newsreader + IBM Plex Sans hierarchy; R-19 unified spread handoff + focus transitions; R-22 direct reuse of hero SVG still-life objects for each matching discipline).
  - Block 3 (Liveliness): PASS (alternating visual-left / visual-right / typographic-statement spreads, top-aligned editorial rhythm, Functional Rose interactive framing).
  - Block 4 (Craftsmanship & Locks): PASS (`C-1`..`C-5`, `R-05`, `R-11`, `R-15`, `R-16`, `R-20`, `R-29`, `R-30`, `R-31`).
- **Not measured:** Lighthouse scores, Core Web Vitals, physical mobile hardware, Firefox, and Safari.

# Phase 5.1 owner review

Refined homepage hierarchy, restraint, continuous Warm Ivory canvas, and interactive focus exploration on local `dev` while keeping the frozen Hero (`1f47562`), Header, Contact, Footer, Work archive, Case Study template, About page, and content databases untouched.

[Hero freeze desktop](screenshots/phase-5.1/hero-freeze-desktop.png) · [Hero-to-Selected-Work boundary](screenshots/phase-5.1/boundary-hero-to-work.png) · [Selected-Work-to-Focus boundary](screenshots/phase-5.1/boundary-work-to-focus.png) · [Creative Disciplines desktop](screenshots/phase-5.1/disciplines-desktop.png) · [Home desktop full](screenshots/phase-5.1/home-desktop-full.png) · [Home mobile full](screenshots/phase-5.1/home-mobile-full.png)

### 1. Summary of Phase 5.1 changes

- **Continuous canvas & zero decorative dividers (`SelectedWork.css`, `Capabilities.css`, `ProjectVisual.css`):**
  - Replaced the mismatched fold gradient with the exact mirror of `Hero.css` (`radial-gradient(ellipse 72vw 48vh at top left, #f2bccb88, transparent), var(--color-bg)`), eliminated all decorative borders/dividers (header rule, spread borders, metric-row dividers, MiMu outer mat/frame, Creative Disciplines band background & row borders), and kept Selected Work -> Creative Disciplines -> Contact on one continuous Warm Ivory (`#fff9f5`) canvas.
- **Wider editorial composition (`SelectedWork.css`, `Capabilities.css`):**
  - Introduced `min(86vw, 1540px)` desktop shells (`1238px` at `1440px` viewport) while keeping reading paragraphs at `38ch–40ch`.
- **Selected Work hierarchy & content reduction (`SelectedWork.jsx`, `ProjectVisual.jsx`, `projectArtDirection.js`, `_drafts/artDirection.js`):**
  - Kept Newsreader `Selected work` paired with a single `"Explore all projects"` action (no project count, no standfirst subtitle, no duplicate bottom archive link).
  - Removed all category eyebrows (`MARKETING · CONTENT · CAMPAIGNS`), redundant organization labels, and public CV provenance prose (`"My CV reports..."`).
  - Applied one primary focal point per project: **Alfamart** (`7.5/4.5` lead spread), **MiMu** (unframed `800×450` artwork + `"Building a matcha brand"` and `"Co-Founder · Brand & Marketing"`), **Hunterstarr** (open `5.2M+` / `"Views on a single content item"` statement on ivory ground), and **IKOM Channel** (`4.5/7.5` reversed spread preserving native `723 / 379` reporting aspect ratio).
  - Converted each interactive spread (`hasCaseStudy(project)`) to a single-tab-stop semantic `<Link>` inside `<h3>` with stretched `::after` hit area and concise un-underlined `"Explore project"` cue; production summary-only projects render zero fake links.
- **Creative Disciplines interactive spread (`Capabilities.jsx`, `Capabilities.css`, `useDisciplinesMotion.js`):**
  - Redesigned as `"Explore by focus"` (`6/6` split): left interactive Newsreader buttons (`Branding`, `Content`, `Marketing`, `Campaigns`) switch the right contextual preview on mouse hover, keyboard focus, or touch tap (preventing unintended first-tap navigation on mobile), paired with an explicit `"Explore <focus> projects"` archive link.

### 2. Exact modified files

- **Modified:** `src/lib/projectArtDirection.js`, `src/content/_drafts/artDirection.js`, `src/components/ui/ProjectVisual.jsx`, `src/components/ui/ProjectVisual.css`, `src/components/sections/SelectedWork.jsx`, `src/components/sections/SelectedWork.css`, `src/components/sections/useSelectedWorkMotion.js`, `src/components/sections/Capabilities.jsx`, `src/components/sections/Capabilities.css`, `src/components/sections/useDisciplinesMotion.js`, `DESIGN.md`, `HANDOFF.md`.
- **Added:** `screenshots/phase-5.1/{hero-freeze-desktop,boundary-hero-to-work,boundary-work-to-focus,disciplines-desktop,home-desktop-full,home-mobile-full}.png`.
- **Frozen (verified untouched):** `Hero.*`, `Header.*`, `artwork/*`, `ContactBlock.*`, `Footer.*`, `Work.*`, `CaseStudy.*`, `About.*`, `src/content/projects/*`, `public/images/*`.

### 3. Browser, pixel-seam & QA verification

- **Hero freeze (`vite preview`, 6 viewports):** `headerHeight: 72px`, `heroBottom === viewportHeight`, `selectedWorkTop === viewportHeight`, `overflowX: false`, `prodSpreadLinks: 0`, `prodCtaLabels: 0` across `360×800`, `390×844`, `768×1024`, `1280×800`, `1440×900` (`h1Rect: { top: 301, left: 267, width: 891, height: 219 }`), and `1920×1080`.
- **Fold pixel-seam measurement (`boundary-hero-to-work.png`, `1440×900`):** Measured adjacent rows `y=449` (Hero) vs `y=450` (Selected Work): `x=10` `(248,217,223)` vs `(247,216,222)` (`delta=1`); `x=120` `(249,220,225)` vs `(249,220,225)` (`delta=0`); `x=360` `(251,228,231)` vs `(250,227,229)` (`delta=2`); `x=720` `(253,239,238)` vs `(253,239,239)` (`delta=1`); `x=1200` `(255,249,245)` vs `(255,249,245)` (`delta=0`).
- **Selected Work -> Creative Disciplines -> Contact boundary:** `swBg: rgb(255, 249, 245)`, `discBg: rgb(255, 249, 245)`, `swBorderBottom: 0px`, `discBorderTop: 0px`, `discBorderBottom: 0px`, `contactBorderTop: 0px`.
- **Draft preview & interactive checks (`/preview`):**
  - `shellWidth: 1238` (`86%` of `1440px`), `eyebrows: 0`, `spreadBorders: 0`, `mobileOverflow: false`.
  - Keyboard `Tab` traversed `Skip link -> Wordmark -> Work -> About -> Get in touch -> Explore all projects -> Explore Alfamart project -> Explore Building a matcha brand project -> Explore Hunterstarr project -> Explore IKOM Channel project -> Branding -> Content -> Marketing -> Campaigns -> Korps Protokoler Mahasiswa (KPM) -> Explore campaigns projects` (strictly 1 tab stop per project).
  - Clicking/focusing each discipline (`Content`, `Marketing`, `Campaigns`, `Branding`) updated the contextual panel and archive `href` (`/work?discipline=...`) without leaving the page.
  - Local `?drafts=1&media=1` private check loaded all 4 images cleanly at native proportions (`1800×1431`, `800×450`, `723×379`, `800×450`) with zero caption clipping (excluded from Git).
  - `prefers-reduced-motion: reduce`: `transitionDuration: 1e-05s`, `spreadOpacity: 1`, `focusOpacity: 1`.
  - Console errors and uncaught page exceptions: `0`.
- **Lint, build, slop & leak scan:** `npm.cmd run lint` (`0` warnings, `0` errors across `90` files), `npm.cmd run build` (`127` modules), `AGENTS.md §11` slop scan (`box-shadow` only as `box-shadow: none`), and `dist/` draft-leak scan (`DIST_LEAK=0`) all passed.
- **Anti-Slop Delivery Gate (`During` mode, dial `ENERGY 3 / RHYTHM 3 / MOTION 2`):**
  - Block 1 (Hard Gate): PASS (R-02/R-03/R-17/R-18/R-23/R-24/R-25/R-26/R-27/R-32/R-35/R-36/R-38/R-39/R-40).
  - Block 2 (Purpose-Gate): PASS (R-01 mirrored fold continuity; R-06 serif/sans hierarchy; R-19 restrained vertical poise + panel settle).
  - Block 3 (Liveliness): PASS (Explicit design read & dials `ENERGY 3 / RHYTHM 3 / MOTION 2`, single focal point per project, structural whitespace, Functional Rose interactive accent).
  - Block 4 (Craftsmanship & Locks): PASS (R-15 owner-approved explicit `"Explore project"` / `"Explore all projects"` / `"Explore by focus"` labels documented in `DESIGN.md`).
- **Not measured:** Lighthouse scores, Core Web Vitals, physical mobile hardware, Firefox, and Safari.

## Archived Phase 4 correction + Phase 5 owner review

Removed **Meet Nazwa** from Home (keeping `public/images/nazwa-formal-portrait.png` and personal biography exclusive to `/about`) and substantially redesigned the homepage below the frozen Phase 2.5 hero, the **Work** archive, and the shared **Case Study** presentation on local `dev` (`Hero -> Selected Work -> Creative Disciplines -> Contact -> Footer`). All Phase 3 drafts remain `published: false` in production until owner publication approval.

[Hero freeze desktop](screenshots/phase-5/hero-freeze-desktop.png) · [Home desktop full](screenshots/phase-5/home-desktop-full.png) · [Home mobile full](screenshots/phase-5/home-mobile-full.png) · [Selected Work desktop](screenshots/phase-5/selected-work-desktop.png) · [Work archive desktop](screenshots/phase-5/work-archive-desktop.png) · [Work archive mobile](screenshots/phase-5/work-archive-mobile.png) · [Case study MiMu](screenshots/phase-5/case-study-mimu.png) · [Case study Alfamart](screenshots/phase-5/case-study-alfamart.png) · [Case study Hunterstarr](screenshots/phase-5/case-study-hunterstarr.png) · [Scroll & interaction recording](screenshots/phase-5/scroll-interaction.webm)

### 1. Visual & architectural overhaul summary

- **Hero freeze & fold continuity:** Kept `Hero.jsx`, `Hero.css`, `Header.jsx`, `Header.css`, `artwork/*`, and `favicon.png` frozen. `SelectedWork` (`#selected-work`) now begins at the exact hero fold, continuing the Hero's bottom-left Blush Pink radial wash (`rgba(242, 188, 203, 0.42)`) seamlessly into Warm Ivory (`#fff9f5`) with no horizontal rule or empty gap.
- **Project art direction & bespoke plates (`src/lib/projectArtDirection.js`, `src/components/ui/ProjectVisual.jsx`):** Replaced generic `IMAGE 4:3 / 1600x1200` placeholder rectangles with Warm Blush Editorial folio plates (deep plum `#402c35` for Alfamart/SDGs 7, blush `#f7edf0` for IKOM/Mealth, warm peach `#faefe8` for OPSY, ivory `#fff9f5` for KPM) displaying real sourced metrics or clean typographic specimens, while framing `public/images/projects/mimu.jpg` untouched at its native `16:9` ratio.
- **Selected Work (`src/components/sections/SelectedWork.jsx`, `useSelectedWorkMotion.js`):** Replaced ruled numbered rows with oversized Newsreader `Selected work` display typography and four alternating editorial spreads:
  1. **Alfamart** (`7/5` lead spread with deep plum editorial folio plate and recruitment/employer-branding copy).
  2. **MiMu** (`12-col` feature showcase framing authentic MiMu artwork on a blush mat with a `5/7` caption bar beneath).
  3. **Hunterstarr** (`textLed` full-width warm-peach typographic broadsheet with zero empty image frame and sourced `5.2M+` / `79K+` / `10K+` metrics).
  4. **IKOM Channel** (`5/7` reversed editorial spread).
- **Creative Disciplines (`src/components/sections/Capabilities.jsx`, `useDisciplinesMotion.js`):** Full-bleed recessed Blush Ivory (`#f7edf0`) band presenting **Branding**, **Content**, **Marketing**, and **Campaigns** as oversized interactive Newsreader links to `/work?discipline=<id>` with live tabular project counts.
- **Contact & Footer colophon (`ContactBlock.jsx`, `useContactMotion.js`, `Footer.jsx`):** Added a bottom-right peach-to-blush corner wash with an oversized Newsreader closing statement (`Have a role or project in mind?`), direct `mailto:` address link, `Copy email` (`aria-live="polite"`), direct channels, and a streamlined editorial colophon footer.
- **Work archive (`src/pages/Work.jsx`, `useArchiveMotion.js`):** Redesigned into an asymmetric `12-col` editorial archive combining wide `7/5` and `5/7` splits, `6-col` companion entries, and full-width `textLed` folios with GSAP `Flip` filter transitions (`All`, `Marketing`, `Branding`, `Content`, `Campaigns`).
- **Case study template (`src/pages/CaseStudy.jsx`, `useCaseStudyMotion.js`, `Metric.css`):** Added project-matched header washes, suppressed duplicate `context` text matching `project.summary`, eliminated empty image covers, promoted `MetricRow` (`Reported figures`) or an italic `Objective` callout for text-led studies (rendering metrics once per study), added `Documentation` gallery support, and upgraded the adjacent case-study pager.
- **Dev preview & localhost-only candidate media (`vite.config.js`, `src/lib/draftPreview.js`, `src/lib/previewState.js`, `src/main.jsx`):** Added `/preview` to enter 9-project draft mode across all routes (`sessionStorage`), plus dev-only footer controls and a loopback-only whitelisted `/__local-review-media/<key>` middleware (`?media=1`) so candidate photos can be inspected locally without copying them into `public/` or `dist/`.

### 2. Exact changed, added & removed files

- **Added:** `src/lib/previewState.js`, `src/lib/projectArtDirection.js`, `src/content/_drafts/artDirection.js`, `src/components/ui/ProjectVisual.jsx`, `src/components/ui/ProjectVisual.css`, `src/components/sections/useSelectedWorkMotion.js`, `src/components/sections/useDisciplinesMotion.js`, `src/components/sections/useContactMotion.js`, `src/pages/useCaseStudyMotion.js`, `screenshots/phase-5/*` (9 PNGs + `scroll-interaction.webm`).
- **Modified:** `.gitignore`, `vite.config.js`, `src/main.jsx`, `src/styles/motion.css`, `src/content/interface.js`, `src/lib/draftPreview.js`, `src/lib/useArchiveMotion.js`, `src/components/ui/Metric.css`, `src/components/sections/SelectedWork.jsx`, `src/components/sections/SelectedWork.css`, `src/components/sections/Capabilities.jsx`, `src/components/sections/Capabilities.css`, `src/components/sections/ContactBlock.jsx`, `src/components/sections/ContactBlock.css`, `src/components/layout/Footer.jsx`, `src/components/layout/Footer.css`, `src/pages/Home.jsx`, `src/pages/Work.jsx`, `src/pages/Work.css`, `src/pages/CaseStudy.jsx`, `src/pages/CaseStudy.css`, `AGENTS.md`, `DESIGN.md`, `HANDOFF.md`.
- **Removed:** `src/components/sections/MeetNazwa.jsx`, `src/components/sections/MeetNazwa.css`, `src/components/sections/useMeetNazwaMotion.js`.

### 3. Browser, isolation & QA verification

- **Hero freeze (`vite preview`, 6 viewports):** Verified `headerHeight: 72px`, `heroBottom === viewportHeight`, `selectedWorkTop === viewportHeight`, `hasMeetNazwa: false`, `overflowX: false`, `brokenImgs: 0`, and section order `['hero', 'selected-work', 'disciplines', 'contact']` at `360×800`, `390×844`, `768×1024`, `1280×800`, `1440×900` (`h1Rect: { top: 301, left: 267, width: 891, height: 219 }`), and `1920×1080` (`390×844` `h1Rect: { top: 296, left: 20, width: 350, height: 160 }`).
- **Production & draft isolation:**
  - `dist/` scan for draft/staging strings (`alfamart`, `hunterstarr`, `MagangHub`, `family-health-communication`, `Nazwa-Website-Content-Pack`, `assets/review`, `__local-review-media`, `70%+`, `5.2M+`): `0` matches.
  - Raw HTTP checks against dev server: `/Nazwa-Website-Content-Pack/README.md` -> `403`, `/__local-review-media/%2e%2e%2fpackage.json` and `/__local-review-media/../../package.json` -> `404`, `/__local-review-media/alfamart/published-content-feed` -> `200` (`image/jpeg`), `/Resume.pdf` -> `200` (`%PDF-`).
  - Production `/work` rendered `6 projects` with `0` case-study links; `/work/mimu` and `/missing-route` rendered `Page not found`.
- **Interactive controls & routes (dev draft preview via `/preview`):**
  - `Skip link -> #main`; `Tab` traversal reached Wordmark -> `Work` -> `About` -> `Get in touch` -> `View all work (9)` -> Alfamart -> MiMu -> Hunterstarr -> IKOM -> Disciplines -> Contact -> Footer with visible `:focus-visible` outlines.
  - Mobile `MENU` toggle -> `aria-expanded="true"`, `Escape` closed drawer and returned focus to `.menu-toggle`.
  - Work Flip filters -> `All` (`9 projects`), `Marketing` (`6 projects`), `Branding` (`3 projects`), `Content` (`7 projects`), `Campaigns` (`5 projects`), each setting `aria-pressed="true"`.
  - Creative Disciplines first row (`Branding`) -> navigated to `/work?discipline=branding`.
  - Case studies (`mimu`, `alfamart`, `hunterstarr`) -> each rendered `1` `<h1>`, `3` deduplicated stages (`Approach`, `Execution`, `Outcome`), `1` `.metric-row`, `0` broken images, and `0` horizontal overflow.
  - Contact `Copy email` -> announced `"Email copied"` with clipboard permission (and fallback `"Copy unavailable. Email: nazraza0408@gmail.com"` without permission).
  - Footer `Back to top` -> scrolled to `scrollY = 0` and focused `.site-wordmark`.
  - Scrolled `/work/alfamart?drafts=1&media=1` -> loaded all `5/5` whitelisted candidate photos cleanly locally (no candidate photos committed).
  - Reverse scroll (`y -> 0`) restored `.hero-art--left` opacity to `1`. `prefers-reduced-motion: reduce` set transitions to `1e-05s` and kept Selected Work header & copy at `opacity: 1`.
  - Console errors / warnings / uncaught exceptions: `0`.
- **Anti-Slop Delivery Gate (`During` mode, dial `ENERGY 3 / RHYTHM 3 / MOTION 3`):**
  - Block 1 (Hard Gate): PASS (R-02 zero em dashes; R-03 zero mobile overflow/broken layout; R-17/R-18/R-36/R-38 sourced content only; R-23/R-24/R-26 zero dead controls; R-25 WCAG AA verified; R-27 empty filter state present; R-32/R-39 keyboard/ARIA/cursor verified; R-40 sized media and `fetchPriority="high"`).
  - Block 2 (Purpose-Gate): PASS (R-01 corner washes continue hero blush/peach atmosphere; R-06 Newsreader + IBM Plex Sans editorial pairing; R-19 section-scoped GSAP transitions + Flip serve scroll continuity and filtering; R-04/R-07/R-08/R-09/R-10/R-12/R-13/R-14/R-22 not misused).
  - Block 3 (Liveliness): PASS (Explicit design read & dials `ENERGY 3 / RHYTHM 3 / MOTION 3`, alternating spreads vs recessed typographic discipline band vs broadsheet, structural whitespace, single Functional Rose interactive accent, Warm Blush Editorial identity motif).
  - Block 4 (Craftsmanship & Locks): PASS (C-1..C-5, R-05, R-11, R-15, R-16, R-20, R-21, R-29, R-30, R-31).
- **Limitations / not measured:** Lighthouse scores, Core Web Vitals field/lab metrics, physical mobile hardware, Firefox, and Safari were not tested.

## Archived Phase 4 owner review

Phase 4 implemented **Meet Nazwa** (`Hero -> Meet Nazwa -> Selected Work -> Capabilities -> Contact`) and its scroll-linked transition from the approved Phase 2.5 hero, while keeping the first-viewport hero, masthead, Selected Work layout, Capabilities, Contact, and About page unchanged and keeping all Phase 3 drafts unpublished. Stopping for owner visual approval before Phase 5.

[Before hero desktop](screenshots/phase-4/before-hero-desktop.png) · [After hero desktop](screenshots/phase-4/after-hero-desktop.png) · [Before hero mobile](screenshots/phase-4/before-hero-mobile.png) · [After hero mobile](screenshots/phase-4/after-hero-mobile.png) · [Meet Nazwa desktop](screenshots/phase-4/meet-nazwa-desktop.png) · [Meet Nazwa mobile](screenshots/phase-4/meet-nazwa-mobile.png) · [Mid-transition](screenshots/phase-4/mid-transition.png) · [Hero-to-Meet-Nazwa recording](screenshots/phase-4/hero-to-meet-nazwa.webm)

### Composition & transition

- **Homepage sequence (`src/pages/Home.jsx`):** Replaced `AboutTeaser` with `MeetNazwa` immediately after `Hero`, so About copy is not duplicated later on Home.
- **Meet Nazwa (`src/components/sections/MeetNazwa.jsx`, `MeetNazwa.css`):**
  - Uses approved copy from `src/content/about.js` (`Hi, I’m Nazwa.`, single factual Telkom University paragraph, and `"More about me"` `<TextLink>` to `/about`), plus synchronized 2-paragraph draft copy in `src/content/_drafts/about.js` when `?drafts=1` is enabled in dev.
  - Frames the approved `public/images/nazwa-formal-portrait.png` (`817 × 1075`, native `817 / 1075` aspect ratio, `object-position: center top`) over an offset `--color-surface` blush paper plane with `1px solid var(--color-rule)` hairline borders and zero pink photo filter or face crop.
  - Desktop (`>= 768px`) pairs the substantial left portrait with large Newsreader display typography (`italic` emphasis on `Nazwa.`) and `42ch` IBM Plex Sans copy on the right; mobile (`< 768px`) recomposes as heading -> portrait -> copy -> `"More about me"`.
- **Boundary continuity:** Migrated the top-left Blush Pink radial wash (`#f2bccb88`) from `.selected-work` onto `.meet-nazwa` so the Hero's bottom-left blush atmosphere continues across the fold. `.selected-work` now sits cleanly on `var(--color-paper)` below a `1px solid var(--color-rule)` divider.

### Animation ownership changes

- **Narrow opt-out in `src/lib/useImmersiveMotion.js`:** Skipped `h2`, `.figure__img`, and `.editorial-project` / `[data-motion="portrait"]` selectors inside `[data-motion-scope="self"]`, leaving existing animations on all other sections untouched.
- **Section-scoped hook (`src/components/sections/useMeetNazwaMotion.js`):** Anchored to `MeetNazwa`'s `sectionRef` using `gsap.matchMedia()` and the shared GSAP + Lenis clock. Scrubs a reversible timeline (`start: 'top 96%'`, `end: 'top 28%'`, `scrub: 0.6`) separating `.meet-nazwa__plane` (`y: 44 -> 0`), `.meet-nazwa__mask` (`y: 34 -> 0`, `clipPath`), `.meet-nazwa__img` (`scale: 1.03 -> 1`, `transformOrigin: center top`), `.meet-nazwa__heading`, and `.meet-nazwa__copy` onto distinct wrappers, refreshing on `document.fonts.ready` and reverting cleanly on unmount or reduced motion.

### Exact modified & added files

- **Added:** `src/components/sections/MeetNazwa.jsx`, `src/components/sections/MeetNazwa.css`, `src/components/sections/useMeetNazwaMotion.js`, `screenshots/phase-4/{before-hero-desktop,after-hero-desktop,before-hero-mobile,after-hero-mobile,meet-nazwa-desktop,meet-nazwa-mobile,mid-transition}.png`, `screenshots/phase-4/hero-to-meet-nazwa.webm`.
- **Modified:** `src/pages/Home.jsx`, `src/components/sections/SelectedWork.css`, `src/content/about.js`, `src/content/_drafts/about.js`, `src/lib/useImmersiveMotion.js`, `AGENTS.md`, `DESIGN.md`, `HANDOFF.md`.
- **Removed:** `src/components/sections/AboutTeaser.jsx`, `src/components/sections/AboutTeaser.css`.

### Browser & QA evidence

Chromium checked `vite preview` across all six viewports:

| Viewport | Header height | Hero bottom | Meet Nazwa top | Portrait natural / rendered | Ratio diff | Horizontal overflow |
|---|---:|---:|---:|---|---:|---|
| 1920 × 1080 | 72px | 1080px | 1080px | 817 × 1075 / 422 × 556 | 0.11% | None |
| 1440 × 900 | 72px | 900px | 900px | 817 × 1075 / 422 × 556 | 0.11% | None |
| 1280 × 800 | 72px | 800px | 800px | 817 × 1075 / 422 × 556 | 0.11% | None |
| 768 × 1024 | 72px | 1024px | 1024px | 817 × 1075 / 382 × 503 | 0.12% | None |
| 390 × 844 | 72px | 844px | 844px | 817 × 1075 / 326 × 430 | 0.15% | None |
| 360 × 800 | 72px | 800px | 800px | 817 × 1075 / 306 × 403 | 0.15% | None |

- **Hero freeze:** `1440 × 900` (`h1Rect: { top: 300, left: 267, width: 891, height: 219 }`) and `390 × 844` (`h1Rect: { top: 296, left: 20, width: 350, height: 160 }`) matched baseline pixel-for-pixel. `hasAboutTeaser` was `false`; sections ordered `['hero', 'meet-nazwa', 'selected-work', 'capabilities', 'contact']`.
- **Scroll & reverse scroll:** Settled Meet Nazwa reached `opacity: 1`, `clipPath: inset(0%)`; scrolling back to `0` restored `.hero-art--left` to `opacity: 1` and reversed Meet Nazwa heading opacity to `0.35`.
- **Reduced motion & navigation:** `prefers-reduced-motion: reduce` kept `.meet-nazwa__mask`, heading, and copy at `opacity: 1` and `clipPath: none`. Clicking `"More about me"` opened `/about` (`public/images/nazwa-formal-portrait.png`); `"GET IN TOUCH"` from `/work` navigated to `/#contact`.
- **Draft isolation & dev preview:** `GET /Nazwa-Website-Content-Pack/README.md` returned HTTP `403`; `/?drafts=1` rendered `Hi, I’m Nazwa.` with `2` draft paragraphs and `4` featured projects, with `0` console warnings/errors and `0` runtime exceptions.
- **Lint, build, slop & leak scan:** `npm.cmd run lint` (`0` errors, `0` warnings across 84 files), `npm.cmd run build` (124 modules), `AGENTS.md §11` slop scan (`box-shadow` only as `box-shadow: none`), and `dist/` draft-leak scan (`0` matches) all passed.
- **Limitations / not measured:** Lighthouse scores, Core Web Vitals, physical mobile hardware, Firefox, and Safari were not tested.

## Archived Phase 3 owner review

Phase 3 migrated the global design tokens to the **Warm Blush Editorial** palette, staged all 9 project records and synchronized profile/experience/education/capabilities drafts under dev-only preview (`?drafts=1`), isolated the local staging pack from HTTP and production builds, and completed the motion infrastructure audit and Phase 4+ documentation updates. The owner-approved Phase 2.5 hero and masthead (`1f47562`) remain frozen and visually unchanged. Stopping for owner review before Phase 4 (Meet Nazwa).

[Before hero desktop](screenshots/phase-3/before-hero-desktop.png) · [After hero desktop](screenshots/phase-3/after-hero-desktop.png) · [Before hero mobile](screenshots/phase-3/before-hero-mobile.png) · [After hero mobile](screenshots/phase-3/after-hero-mobile.png) · [After Work desktop](screenshots/phase-3/after-work-desktop.png) · [After About desktop](screenshots/phase-3/after-about-desktop.png)

### 1. Content migration summary

- Adapted `Nazwa-Website-Content-Pack/content/*.json` into the existing JS content architecture without duplicating sources of truth or exposing staging `review` / `source` / `notes` / `candidate_assets` metadata.
- Added unified read access via `src/lib/siteContent.js` (`getAboutContent()`, `getCapabilities()`, `getEducation()`, `getExperience()`), keeping the existing 6 published projects and current production copy intact until owner publication approval.
- Added dev-only draft preview in `src/lib/draftPreview.js` (loaded only when `import.meta.env.DEV` is true via `src/main.jsx`; activated with `?drafts=1`, cleared with `?drafts=0`). Production builds strip this branch and `vite.config.js` throws a build error if `_drafts` or `Nazwa-Website-Content-Pack` is ever resolved during `vite build`.
- Updated `src/pages/CaseStudy.jsx` to omit the empty `.case-study__cover` slot when `textLed: true` and no cover image is supplied.

### 2. Project inventory and publication status

All 9 Phase 3 draft projects are staged in `src/content/projects/_drafts/` with `published: false`, full `metrics` + attribution notes, and complete `story` stages (`context`, `approach`, `execution`, `outcome`). Featured order is 1–4 (`alfamart`, `mimu`, `hunterstarr`, `ikom-channel`). The 6 existing files in `src/content/projects/[!_]*.js` remain `published: true` in production until approved.

| Order | Slug | Organization | Featured | Production status | Draft status | Case study ready |
|---:|---|---|---|---|---|---|
| 1 | `alfamart` | Alfamart / Alfakarir | yes | Not in prod | `published: false` (`_drafts`) | yes (6 metrics) |
| 2 | `mimu` | Matchachie Matchachu (MiMu) | yes | `published: true` (legacy) | `published: false` (`_drafts`) | yes (3 metrics; preserves `/images/projects/mimu.jpg`) |
| 3 | `hunterstarr` | Hunterstarr | yes | Not in prod | `published: false` (`_drafts`) | yes (3 metrics; `textLed: true`) |
| 4 | `ikom-channel` | IKOM Channel | yes | `published: true` (legacy) | `published: false` (`_drafts`) | yes (2 metrics) |
| 5 | `opsy-store` | OPSY Store | no | `published: true` (legacy) | `published: false` (`_drafts`) | yes |
| 6 | `mealth-wellness` | Mealth Wellness | no | `published: true` (legacy) | `published: false` (`_drafts`) | yes |
| 7 | `kpm-telkom` | Korps Protokoler Mahasiswa (KPM) | no | `published: true` (legacy) | `published: false` (`_drafts`) | yes |
| 8 | `sdgs-renewable-energy` | SDGs 7 Renewable Energy | no | `published: true` (legacy) | `published: false` (`_drafts`) | yes (1 metric) |
| 9 | `family-health-communication` | Family Health Communication | no | Not in prod | `published: false` (`_drafts`) | yes (`textLed: true`) |

Synchronized profile drafts are staged in `src/content/_drafts/{about,capabilities,experience,education}.js`, using the approved `public/images/nazwa-formal-portrait.png` (`817 × 1075`) and neutral MiMu wording (`Co-Founder · Brand & Marketing`).

### 3. Updated design token inventory (`src/styles/tokens.css`)

Migrated from legacy umber (`#f7f3ed`, `#efe9df`, `#794a34`, `#1e1714`) to **Warm Blush Editorial** while preserving all font families (`Newsreader`, `IBM Plex Sans`), type scales, spacing, radii, and motion tokens:

- **Primitives:** `--palette-ivory: #fff9f5`, `--palette-blush: #f2bccb`, `--palette-peach: #f4d3bd`, `--palette-rose: #b84e69`, `--palette-rose-functional: #85374e`, `--palette-ink: #402c35`.
- **Semantic tokens:** `--color-bg: var(--palette-ivory)`, `--color-surface: #f7edf0`, `--color-surface-warm: #faefe8`, `--color-text: var(--palette-ink)` (`12.35:1` on bg), `--color-text-muted: #66505a` (`7.04:1` on bg, `6.41:1` on surface), `--color-accent-decorative: var(--palette-rose)` (decorative only), `--color-accent-interactive: var(--palette-rose-functional)` (`7.58:1` on bg, `6.91:1` on surface, `4.83:1` on blush), `--color-hover-bg: #fdf3f6`, `--color-hover-accent: var(--palette-ink)`, `--color-border: #826b75` (`4.67:1` on bg), `--color-rule: rgba(64, 44, 53, 0.14)`, `--color-focus: var(--palette-rose-functional)`.
- **Aliases:** `--color-paper`, `--color-ink`, `--color-muted`, `--color-accent`, `--color-accent-hover` map cleanly to the semantic tokens; `Header.css` and `base.css` consume these tokens without changing hero/navbar appearance.

### 4. Assets awaiting owner approval

All 21 candidate files under `Nazwa-Website-Content-Pack/assets/review/` are inventoried in `PLACEHOLDERS.md` and remain excluded from `public/`, `src/`, `dist/`, and committed screenshots pending permission, privacy, and resolution review:
- **Alfamart (5):** `recruitment-on-camera.jpeg`, `alfability-interview.jpeg`, `seminar-coverage.jpeg`, `corporate-event.jpeg`, `published-content-feed.jpeg`
- **MiMu (4):** `product-packaging.jpeg`, `popup-promotion.jpeg`, `customer-interaction.jpeg`, `team-activation.jpeg`
- **IKOM Channel (3):** `on-camera-reporting.jpeg`, `studio-production.jpeg`, `campus-coverage.jpeg`
- **OPSY Store (2):** `footwear-assortment.jpeg`, `social-promotion.jpeg`
- **Mealth Wellness (3):** `team-consultation.jpeg`, `yoga-activities.jpeg`, `content-direction.jpeg`
- **KPM Telkom (3):** `gemastik.jpeg`, `protocol-team.jpeg`, `event-coverage.jpeg`
- **SDGs 7 Renewable Energy (1):** `community-team.jpeg`
- **Intentionally without images:** `hunterstarr` and `family-health-communication` (`textLed: true`), plus `public/images/og.jpg` (`1200 × 630`).

### 5. Remaining content uncertainties

Tracked in `PLACEHOLDERS.md`: MiMu official title conflict (`Co-Founder & Chief Branding Officer` vs `CEO`), active/present status of MiMu and Mealth Wellness, metric attribution confirmations (Alfamart, MiMu, Hunterstarr, IKOM Channel, SDGs 7), separate review of `public/Resume.pdf`, current availability, HR/Human Capital scope, Instagram suitability, custom brand mark/favicon, and canonical `sitemap.xml` domain.

### 6. Motion infrastructure audit findings

Documented in `DESIGN.md §7`:
- Single `Lenis` + `gsap.ticker` + `ScrollTrigger.update` loop in `src/lib/scroll.js` works cleanly and turns off under `prefers-reduced-motion: reduce`.
- **Overlaps identified:** (1) `.figure__img` receives both CSS-variable `--image-scale`/`--image-drift` from `useImmersiveMotion` and GSAP `scale` + `clearProps: 'transform'` from `projectReveal.js`/`useEditorialMotion`; (2) `useImmersiveMotion` globally selects all `h2` elements inside `<main>`, which would collide with any custom `<h2>` choreography in Phase 4+ sections unless scoped or opted out; (3) `.figure` hover vs `.figure__frame` revisit `clearProps: 'transform'`; (4) duplicate `document.fonts.ready` refreshes across three hooks.
- **Phase 4+ rule:** Follow `useArtworkMotion`'s scoped `gsap.matchMedia()` pattern anchored to each section's `ref`, separate layout/entrance/hover/scroll wrappers, and avoid adding another scroll loop.

### 7. Modified and added files

- **Modified:** `vite.config.js`, `src/main.jsx`, `src/styles/tokens.css`, `src/styles/base.css`, `src/components/layout/Header.css`, `src/components/sections/AboutTeaser.jsx`, `src/components/sections/Capabilities.jsx`, `src/pages/About.jsx`, `src/pages/CaseStudy.jsx`, `src/lib/projects.js`, `src/content/projects/_template.js`, `AGENTS.md`, `DESIGN.md`, `PLACEHOLDERS.md`, `HANDOFF.md`.
- **Added:** `src/lib/siteContent.js`, `src/lib/draftPreview.js`, `src/content/_drafts/{about,capabilities,education,experience}.js`, `src/content/projects/_drafts/{alfamart,mimu,hunterstarr,ikom-channel,opsy-store,mealth-wellness,kpm-telkom,sdgs-renewable-energy,family-health-communication}.js`, `screenshots/phase-3/{before-hero-desktop,after-hero-desktop,before-hero-mobile,after-hero-mobile,after-work-desktop,after-about-desktop}.png`.

### 8. Actual test results

- **`npm.cmd run lint`:** Passed (`0` errors, `0` warnings across 83 files).
- **`npm.cmd run build`:** Passed (`vite build`, 123 modules, `protectStagingAndDrafts` plugin active).
- **Slop scan (`AGENTS.md §11`):** Passed (zero em dashes, zero banned copy, `box-shadow` appears only as `box-shadow: none`).
- **Production bundle leak scan (`dist/`):** Passed (`0` matches for `alfamart`, `hunterstarr`, `MagangHub`, `family-health-communication`, `draft_for_owner_review`, `Nazwa-Website-Content-Pack`, `assets/review`, `70%+`, `5.2M+`).
- **Dev server HTTP isolation:** `GET http://127.0.0.1:5173/Nazwa-Website-Content-Pack/README.md` returned HTTP `403`.
- **Production Chromium QA (`vite preview` across `360x800`, `390x844`, `768x1024`, `1280x800`, `1440x900`, `1920x1080`):**
  - Hero & navbar preserved identically before vs after (`1440x900` `h1Rect` `{ top: 300, left: 267, width: 891, height: 219 }`, `headerHeight: 72`; `390x844` `h1Rect` `{ top: 296, left: 20, width: 350, height: 160 }`, `headerHeight: 72`).
  - Selected Work started at exact fold (`800`, `844`, `1024`, `800`, `900`, `1080`), `overflowX: false` at all 6 viewports, migrated `body` background `rgb(255, 249, 245)` and ink `rgb(64, 44, 53)`.
  - `/work` (`6 projects`), `/about`, broken image count (`0`), and `prefers-reduced-motion: reduce` (`transitionDuration: 1e-05s`, `h1Opacity: 1`) all passed.
- **Dev draft preview QA (`?drafts=1`):**
  - Home showed 4 featured projects (`Alfamart`, `MiMu`, `Hunterstarr`, `IKOM Channel`), `/work?drafts=1` showed `9 projects`, `/work/alfamart?drafts=1` rendered `6` metrics and `4` story stages, `/work/hunterstarr?drafts=1` and `/work/family-health-communication?drafts=1` rendered text-led without `.case-study__cover`, `/about?drafts=1` rendered `817 × 1075` portrait and `10` timeline items (`9` experience + `1` education), with `0` console warnings/errors and `0` runtime exceptions.
- **Not measured:** Lighthouse scores, Core Web Vitals field/lab metrics, physical mobile devices, Firefox, and Safari.

## Archived Phase 2.5 owner review

The global masthead and hero optical balance on local `dev` are refined while preserving the owner-approved Phase 2.3 hero illustrations, Newsreader headline typography, gradient, scroll continuity, and full-viewport fold positions. Owner visual approval is requested before updating the favicon or proceeding to another section.

[Desktop](screenshots/phase-2.5/desktop.png) · [Navbar close-up](screenshots/phase-2.5/navbar-close-up.png) · [Mobile](screenshots/phase-2.5/mobile.png) · [Mobile menu](screenshots/phase-2.5/mobile-menu.png)

### Masthead & hero refinements

- **Wordmark & navigation typography:** Switched the `Nazwa Az Zahra` wordmark to IBM Plex Sans (`weight: 600`, `17–20px`, `-0.02em` tracking) and preserved the `.site-wordmark__text` / `.site-wordmark__mark` structure for the upcoming custom brand mark. Set `WORK` and `ABOUT` to uppercase `15px` medium-weight IBM Plex Sans (`0.04em` tracking) with a `22px` gap.
- **Contact CTA:** Styled `"GET IN TOUCH"` in matching uppercase `15px` medium-weight IBM Plex Sans, dark plum (`#402c35`) with warm ivory (`#fff9f5`) text and `4px` radius, and removed the directional arrow and its motion.
- **Edge alignment:** Tightened desktop/tablet masthead horizontal padding to `18–24px` (`clamp(1.125rem, 1.5vw, 1.5rem)`) while keeping `16–20px` on mobile (`< 640px`).
- **Hero optical balance:** Lifted `.hero h1` optically using `--hero-optical-lift: 4.5vh` on desktop/tablet and `5.5vh` on mobile (`margin-bottom: calc(var(--hero-optical-lift) * 2)`) without altering font size, line height, keyframes, or the corner illustrations.

### Browser evidence

Chromium checked `vite preview` across all six viewports:

| Viewport | Horizontal padding | Wordmark size | `WORK`/`ABOUT` gap | `h1` gap below header | `h1` gap above artwork | First pixel of Selected Work | Horizontal overflow |
|---|---:|---:|---:|---:|---:|---:|---|
| 1920 × 1080 | 24px | 20px | 22px | 291px | 40px | 1080px | None |
| 1440 × 900 | 22px | 19.6px | 22px | 228px | 56px | 900px | None |
| 1280 × 800 | 19px | 19.2px | 22px | 195px | 50px | 800px | None |
| 768 × 1024 | 18px | 17.92px | 22px | 336px | 281px | 1024px | None |
| 390 × 844 | 18px | 17px | (drawer) | 224px | 240px | 844px | None |
| 360 × 800 | 16px | 17px | (drawer) | 178px | 200px | 800px | None |

- **Header & CTA checks:** Header height remained `72px` at all 6 viewports. `ctaHasSvg` was `false`. Both `WORK`/`ABOUT` and `GET IN TOUCH` rendered in uppercase `15px` medium IBM Plex Sans.
- **Keyboard, mobile & reduced motion:** Tab reached `Skip to main content` -> `Nazwa Az Zahra` -> `Work` -> `About` -> `Get in touch` with visible `:focus-visible` outlines. Mobile menu opened `Work`, `About`, and `Get in touch` (`44px` height, uppercase), and `Escape` closed the drawer and returned focus to `.menu-toggle`. Clicking `"GET IN TOUCH"` scrolled to `#contact` on Home (`scrollY: 3609`). `/work`, `/about`, and `/missing-route` rendered with `1` `<h1>`, zero horizontal overflow, and `0` console/runtime errors. `prefers-reduced-motion: reduce` set CTA transition duration to `0.01ms` (`1e-05s`) and kept `.hero h1` at `opacity: 1`.
- **Lint, build & slop scan:** `npm.cmd run lint` (`0` errors, `0` warnings), `npm.cmd run build`, and the `AGENTS.md §11` slop scan passed (`box-shadow` appears only as `box-shadow: none`). Lighthouse and Web Vitals were not measured.

## Archived Phase 2.4 owner review

The global masthead on local `dev` is refined while preserving the owner-approved Phase 2.3 hero artwork, typography, background, headline, motion, full-viewport behavior, and transition into Selected Work. Owner visual approval is requested before updating the favicon or proceeding to another section.

[Desktop](screenshots/phase-2.4/desktop.png) · [Navbar close-up](screenshots/phase-2.4/navbar-close-up.png) · [Mobile](screenshots/phase-2.4/mobile.png) · [Mobile menu](screenshots/phase-2.4/mobile-menu.png)

### Masthead changes

- **Edge-aligned gutters:** Replaced the 4.5vw desktop gutter with responsive horizontal padding (`24–32px` on tablet/desktop `>= 640px`, `16–20px` on mobile `< 640px`).
- **Wordmark:** Strengthened `Nazwa Az Zahra` to `20–22px` (`clamp(1.25rem, 1.18rem + 0.25vw, 1.375rem)`) in Newsreader (`weight: 500`, `-0.025em` tracking) and prepared `.site-wordmark__text` / `.site-wordmark__mark` structure for a future custom brand mark without altering the favicon.
- **Navigation & Contact CTA:** Kept `Work` and `About` in `15px` medium-weight IBM Plex Sans with generous spacing (`clamp(1.75rem, 2.4vw, 2.5rem)`), removed the duplicate header Resume button, and added a compact dark-plum (`#402c35`) `"Get in touch"` CTA with warm ivory (`#fff9f5`) text, `4px` radius, and a subtle directional arrow. Clicking `"Get in touch"` scrolls to `#contact` on Home and About, and navigates to `/#contact` from Work, CaseStudy, and 404.
- **Mobile (`< 640px`):** Preserved the accessible `"Menu"` / `"Close"` drawer globally so mobile bars stay uncrowded (`44px` touch targets, `Escape` dismissal returning focus to the toggle, and `Work`, `About`, and `"Get in touch"` inside the drawer).

### Browser evidence

Chromium checked `vite preview` across all six viewports:

| Viewport | Horizontal padding | Wordmark size | Header height | First pixel of Selected Work | Horizontal overflow |
|---|---:|---:|---:|---:|---|
| 1920 × 1080 | 32px | 22px | 72px | 1080px | None |
| 1440 × 900 | 29px | 22px | 72px | 900px | None |
| 1280 × 800 | 26px | 22px | 72px | 800px | None |
| 768 × 1024 | 24px | 20.8px | 72px | 1024px | None |
| 390 × 844 | 18px | 20px | 72px | 844px | None |
| 360 × 800 | 16px | 20px | 72px | 800px | None |

- **Hero freeze verified:** Header height remained `72px` at every viewport and Selected Work started at the exact fold boundary (`800px`, `844px`, `1024px`, `800px`, `900px`, `1080px`).
- **Keyboard & focus:** Tab reached `Skip to main content` -> `Nazwa Az Zahra` -> `Work` -> `About` -> `Get in touch` on desktop with visible `:focus-visible` outlines. At `390 × 844`, opening the menu exposed `Work`, `About`, and `Get in touch` at `44px` height, and `Escape` closed the drawer and returned focus to `.menu-toggle`.
- **Routes & CTA:** `/work`, `/about`, and `/missing-route` rendered with `1` `<h1>`, zero horizontal overflow, and zero console/runtime errors. Clicking `"Get in touch"` scrolled to `#contact` on Home (`scrollY: 3609`) and navigated from `/work` to `/#contact`.
- **Reduced motion:** Emulating `prefers-reduced-motion: reduce` set CTA transition duration to `0.01ms` (`1e-05s`) and kept the hero headline at `opacity: 1`.
- **Lint, build & slop scan:** `npm.cmd run lint` (0 errors, 0 warnings), `npm.cmd run build`, and the `AGENTS.md §11` slop scan passed (`box-shadow` appears only as `box-shadow: none`). Lighthouse and Web Vitals were not measured.

## Archived Phase 2.3 owner review

The production homepage on local `dev` now frames the approved headline with two original ink-and-pastel still lifes. Owner visual approval is pending.

[Desktop](screenshots/phase-2.3/desktop.png) · [Mobile](screenshots/phase-2.3/mobile.png) · [Both drawings at 2×](screenshots/phase-2.3/artwork-close-up.png) · [Opening](screenshots/phase-2.3/opening.webm) · [Scroll to Selected Work and back](screenshots/phase-2.3/hero-to-selected-work.webm)

### Artwork review

The reference builds two steep silhouettes that taper toward a clear central reading area. Here the camera strap and curling film make a low sweep across the open notebook. On the opposite side the microphone rises above the carton, while the cup and letter bring weight toward the foreground. The drawings use ink, warm paper, flat colour, mesh and limited stippling. [Purplethumb reference](https://www.awwwards.com/inspiration/hero-section-purplethumb-design-studio)

The magazine has a two-colour printed spread, the swatches share a pivot, and the phone shows a small feed. The cup label crops the existing MiMu profile mark directly from `public/images/projects/mimu.jpg`. Its small source is visible at close enlargement. The cup and plain striped carton are editorial interpretations. The mobile compositions keep the camera, swatches and film on the left, and cup, microphone and envelope on the right.

The SVGs live in `src/components/sections/artwork/`. Each object has separate groups for placement, assembly and pointer depth. The entrance finishes in about 1.3 seconds. After that, only pointer input and scroll move the artwork. The hero uses the shared GSAP instance and existing Lenis clock.

### Browser evidence

Chrome checked the following settled layouts. Measured clearance includes the pencil, strap, film and paper corners. The headline's layout box was centered in both axes at every size.

| Viewport | Visible objects per side | Closest artwork edge to viewport | First pixel of Selected Work |
|---|---:|---:|---:|
| 1920 × 1080 | 5 | 18px | 1080px |
| 1440 × 900 | 5 | 15px | 900px |
| 1280 × 800 | 5 | 14px | 800px |
| 768 × 1024 | 5 | 20px | 1024px |
| 390 × 844 | 3 | 10px | 844px |
| 360 × 800 | 3 | 10px | 800px |

- Visual inspection covered all six sizes, the enlarged drawings and frames from both production-preview recordings. After the first review the envelope moved up, the pencil moved clear of the camera and the desktop drawings gained more clearance at the fold.
- The home, archive, about and 404 layouts fit horizontally at all six sizes. Checked text boxes fit their containers. The illustrations cleared the headline at every size.
- Both clusters faded to intermediate opacity, reached zero, returned to the same intermediate value at the same scroll position, then recovered full opacity at the top. The recording shows the wash continuing through the fold.
- Moving the mouse changed the foreground camera transform on desktop. The three touch emulations retained the resting transform. Initial and live reduced-motion checks restored full opacity and static geometry, including partway down the hero.
- Navigating to Work removed both hero pointer listeners, all tweens targeting the old artwork, and its ScrollTrigger. Returning home installed one hero trigger. React Strict Mode was active during this test.
- No console errors, warnings or schema warnings appeared on the four page types, the six summary-only project URLs or the three archived development studies.
- `npm.cmd run lint` and `npm.cmd run build` passed. The repository copy/style scan found no prohibited matches. The gradient declarations remain confined to the existing corner washes and Selected Work transition.
- Project facts and the open confirmations in `PLACEHOLDERS.md` carry forward from `81171a0`. Lighthouse and Web Vitals were not measured.

### Control checks

| Control | Browser result |
|---|---|
| Skip link | Enter placed focus on main. Keyboard traversal reached every visible control on Home, Work, About and 404 with a visible outline. |
| Wordmark and Home | Opened the homepage. |
| Header and footer Work / About | Opened their respective routes. Both homepage links also worked at 360px. |
| Inner-page mobile Menu | Enter opened the drawer, Tab reached Work, and Escape returned focus to the toggle. |
| View all work and About teaser | Opened the archive and About routes. |
| Work filters | All showed 6 projects, Marketing 2, Branding 1, Content 2 and Campaigns 2. The selected filter exposed its pressed state. |
| Six project URLs | Each rendered the 404 page for a project with an inline summary. |
| 404 recovery actions | Opened Home and Work respectively. |
| Resume links | Opened the local PDF in a new tab. The file response contained a PDF signature. |
| LinkedIn and Instagram | Each opened its configured URL in a new tab. The destination request was intercepted for verification. |
| Email links | Each used the owner's mailto address. Checking the destination did not require sending mail. |
| Copy email | Copied the configured address and displayed the live confirmation. |
| Back to top | Returned the page to the top and focused the wordmark. |

## Archived Phase 2.2 owner review

The production hero retains the approved headline, entrance and masthead. A print swatch fan and a cropped film strip reference branding and content production. CSS draws each object at the outer edge. The objects ignore pointer input and are hidden from screen readers. Both simplify on small screens.

The blush gradient has the same horizontal radius and source color on both sides of the fold. The incoming wash fades over the Selected Work opening into the existing paper. A shorter top inset brings the archive heading forward. The existing project entrance runs on its original scroll controller.

[Desktop](screenshots/phase-2.2/desktop.png) ? [Mobile](screenshots/phase-2.2/mobile.png) ? [Mid-scroll](screenshots/phase-2.2/transition.png) ? [Recording](screenshots/phase-2.2/hero-to-work.webm)

Chromium checked 360?800, 390?844, 768?1024, 1280?800, 1440?900 and 1920?1080. At all sizes the headline was centered, navigation reached Work and About and returned home, the document fit horizontally, and Selected Work started at the viewport boundary. Reduced motion disabled the entrance. Browser error checks, lint and production build passed. The new edge treatments await owner visual review.

## Archived Phase 2.1 review

The owner approved the typographic direction at `1a1b901`. The homepage now opens with the name, Work and About above the centered Newsreader headline. The 650ms entrance runs directly on the heading. The masthead spans the viewport with 4.5vw side padding and a 16px minimum.

[Desktop](screenshots/phase-2.1/desktop.png) ? [Mobile](screenshots/phase-2.1/mobile.png)

Chromium verified the rendered headline center, equal navigation gutters, zero document overflow and the next section beginning exactly at the fold across 360?800, 390?844, 768?1024, 1280?800, 1440?900 and 1920?1080. Work and About opened their routes and the brand returned home at every size. Reduced motion disabled the entrance. Console and page-error checks were clear. The obsolete hero GSAP selectors were removed. Lint and production build passed.

The supplied 817?1075 formal portrait is retained at its original path for future About and professional profile work. The hero uses typography only.

## Archived Phase 2 review

Open the homepage on the local dev server. The owner rejected the three Phase 1 compositions. This revision starts from the production headline and reduces the opening to one introduction and an in-page link.

[Desktop](screenshots/phase-2/desktop.png) ? [Mobile](screenshots/phase-2/mobile.png) ? [Motion recording](screenshots/phase-2/hero.webm)

Lint and production build passed. Chromium placed the first pixel of Selected work at the viewport boundary at 360?800, 390?844, 768?1024, 1280?800, 1440?900 and 1920?1080. All six checks found the CTA inside the viewport, Work and About visible, and zero document overflow. Enter on the CTA scrolled to the project section and moved focus there. Reduced motion disabled the introduction animation. Owner visual approval is pending.

## Archived Phase 1 handoff

Review the three development routes in motion and select the composition, portrait crop and transition to carry forward. The owner approved a warm editorial direction with Fashion Editorial at 50%, Creative Journal at 35% and Contemporary Creative Studio at 15%. These weights describe the mood. Each hero remains a proposal.

Run `npm run dev` and open the links below on the server's reported port. The production build uses the existing homepage and 404.

| Development preview | Composition and movement | Browser evidence |
|---|---|---|
| [Fashion Editorial](http://127.0.0.1:5173/prototype/editorial) | The surname hangs below the oversized first name in italic. A blush corner frames the portrait on the opposite page edge. A short cover wipe opens the photograph. Scroll settles the project artwork and raises the credit beside it. | [Desktop](screenshots/phase-1/editorial-desktop.png) · [Mobile](screenshots/phase-1/editorial-mobile.png) · [Scroll](screenshots/phase-1/editorial-transition.png) |
| [Creative Journal](http://127.0.0.1:5173/prototype/journal) | A slightly tilted, tall portrait sits beside a first-person greeting. On mobile the two stay together above the introduction. Small portrait drift, a settling peach corner and an incoming project image carry the eye down the page. | [Desktop](screenshots/phase-1/journal-desktop.png) · [Mobile](screenshots/phase-1/journal-mobile.png) · [Scroll](screenshots/phase-1/journal-transition.png) |
| [Contemporary Creative Studio](http://127.0.0.1:5173/prototype/studio) | IBM Plex Sans and Newsreader share a wide masthead. The name settles from opposite sides above a close portrait and professional introduction. The next title moves horizontally as its rose rule extends with scroll. | [Desktop](screenshots/phase-1/studio-desktop.png) · [Mobile](screenshots/phase-1/studio-mobile.png) · [Scroll](screenshots/phase-1/studio-transition.png) |

Sirnik's opening separates small navigation and supporting text from one dominant statement, then gives the next statement room to assemble during scroll. The studies use that pacing principle with Nazwa's own name, portrait and MiMu credit. Reference reviewed in live Chromium. [Sirnik](https://www.sirnik.co/)

## Repository and implementation

The initial tree was clean on `dev`. React 19 and Vite 8 use React Router, self-hosted Newsreader and IBM Plex Sans, CSS custom properties and a content-driven six-project archive. PageShell owns production navigation, focus, Lenis and immersive motion. The shared scroll utility advances Lenis from GSAP's ticker and forwards scroll to ScrollTrigger.

The preview routes are lazy-loaded siblings of the production route under a Vite development guard. Each mounts the existing scroll utility once and owns its scoped GSAP media context. Unmount and motion-preference changes revert the timelines. The base layout is visible without GSAP. Project artwork uses its full original 800 × 450 frame. The portrait uses proportional crops of the 902 × 1414 source.

| Changed path | Purpose |
|---|---|
| AGENTS.md | Current phase, content authorization and gradient verification |
| DESIGN.md | Approved palette, contrast and scope, experimental compositions |
| src/main.jsx | Development-only route registration |
| src/content/heroStudies.js | English preview copy |
| src/prototypes/HeroStudy.jsx | Preview markup, motion and section navigation |
| src/prototypes/studies.css | Scoped layout, typography, masks and responsive states |
| screenshots/phase-1/ | Nine Chromium screenshots linked above |
| HANDOFF.md | Review record |

## Verification

- Baseline and final `npm run lint` and `npm run build` passed without warnings. The final production JS and CSS filenames and content hashes matched baseline. No dependency changes.
- All three previews passed Chromium at 1440 × 900, 1280 × 800, 768 × 1024, 390 × 844, 360 × 800 and 1920 × 1080. Checks included document and text overflow, loaded images, heading count, native document flow and wheel scrolling. Desktop, mobile and mid-scroll screenshots were inspected.
- Keyboard Tab reached all seven links in order on each preview with visible outlines. Skip link moved focus to main. Brand opened Home. Work and About opened their respective routes. Selected work moved focus and scroll to the project. View all work opened the archive. Email Nazwa exposed the approved mailto address. OS mail-client delivery was outside the browser test.
- Direct section hashes reached the project. Scroll in both directions worked. StrictMode produced one active ScrollTrigger in Editorial and Studio and two in Journal, as designed. Changing to reduced motion removed all study triggers. Sixty animation-frame intervals sampled during each desktop wheel action had zero intervals above 50ms. This is a local Chromium observation. Lighthouse and Web Vitals were not measured.
- Functional rose contrast against ivory, blush and peach measured 7.58, 4.83 and 5.61 to one respectively. Ink measured 12.35, 7.87 and 9.14 to one. Ratios and usage are documented in DESIGN.md.
- Final development route and navigation checks reported zero console warnings or errors. Home, Work, About, a summary-only project URL and an unknown URL rendered with one heading. Production mobile menu opened, Escape restored button focus, each Work filter selected correctly and the resume returned HTTP 200. All three production preview paths rendered Page not found.
- The 1440 × 900 reduced-motion homepage screenshot was byte-identical before and after. Production JS/CSS hashes also matched for the normal-motion code. The initial preview checks exposed a Lenis anchor issue and a lazy-router warning. Both were fixed and the checks repeated.

## Open items

Only MiMu has project artwork. The other five projects and the social preview image still need assets. PLACEHOLDERS.md tracks those items and unresolved content. The supplied portrait is authorized for these experiments. The owner will choose its final treatment. Updated CV and portfolio database synchronization belong to the next content phase. Browser QA used Chromium emulation. Physical-device, Firefox and Safari results are unverified.
