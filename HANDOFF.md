# Phase 2.5 owner review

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
