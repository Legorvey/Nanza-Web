# Review notes

The changes are uncommitted. No deployment or external messages were sent.

## Owner correction after the first review

The owner wanted noticeable animation and intended to keep Lenis. Removing Lenis in the first pass missed that intent. Lenis has now been restored, including its stylesheet, React lifecycle cleanup, live reduced-motion handling, and immediate route positioning. The owner approved updating DESIGN.md to MOTION 2 and requested Anti Slop gating throughout. See [MOTION-REVIEW.md](MOTION-REVIEW.md) for the current motion implementation and evidence. The detailed gate below records the first pass; its native-scrolling statements and MOTION 1 settings describe that earlier revision.

## Implementation

The plan was presented before editing: recover verified content, refine the editorial layout, add focused GSAP control feedback, then verify and document the result.

- Restored all six original projects from `9430259^:src/components/Projects.jsx`. An exact-string comparison confirmed every objective, role, and impact is unchanged.
- Replaced the three published samples with real project records. Samples remain under underscore-prefixed filenames with `published: false`.
- Removed public HR claims. Resume experience and education are sourced from `public/Resume.pdf`; no project years or case-study narratives were inferred.
- Reworked Home and Work into ruled editorial indices. Capabilities use a recessed typographic grid; About and Contact use asymmetric splits.
- Added 220ms GSAP navigation underline and drawer feedback, with the specified easing, scoped cleanup, and immediate reduced-motion states. The implementation uses [GSAP matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/) to respond to live preference changes.
- Restored native scrolling, removed Lenis, corrected heading focus after lazy route changes, kept above-the-fold priority images visible, and removed duplicate static page titles/descriptions so React owns route metadata.
- Updated the project template, README, and open-content checklist. Local screenshot and browser-check artifacts are in the ignored `.antislop-review/` directory.

## Reasons for the visual decisions

- Color: the prescribed warm paper and umber palette makes the portfolio read like a printed communications monograph.
- Typography: Newsreader establishes the editorial voice; IBM Plex Sans keeps roles, outcomes, and metadata readable.
- Layout: ruled project rows let recruiters compare what Nazwa did and what changed without opening a page.
- Spacing: the prescribed fluid scale separates major bands while keeping related facts together.
- Geometry: flat figures and hairlines follow the paper motif; no floating cards or decorative icons were needed.
- Imagery: existing owner assets are retained; explicit typographic covers make missing evidence visible without fabricating work.
- Motion: a short drawer transition explains the change in navigation state; underlines give pointer and keyboard feedback without interrupting reading.

## Definition of Done evidence

| Check | Result and evidence |
|---|---|
| Lint and build | PASS. `npm run lint` and `npm run build` succeeded after each phase and at final verification. The linter excludes bundled agent-skill scripts and build output; application rules remain enabled. |
| Dev routes and console | PASS. Chrome automation visited `/`, `/work`, `/about`, an unknown route, every restored project's summary-only URL, and a former sample URL. No browser errors, console warnings, or schema warnings. |
| Copy and visual-ban scan | PASS. Repository `rg` scans found no banned copy, em dashes, forbidden dependencies/effects, shadows, dead `href="#"`, or placeholder markers in components/pages. |
| Keyboard | PASS. Every visible control on Home, Work, About, and 404 was reached by Tab with a solid focus outline. Skip link focuses main. Enter opens the menu, Tab reaches Work, Escape closes it and restores toggle focus. Route changes focus the h1. |
| Controls | PASS. The control-by-control results are listed below. External popups were intercepted for destination checks, without claiming that remote profiles were available or authenticated. |
| Responsive layout | PASS. Six representative route states checked at 360, 768, 1280, and 1920px. No document or text overflow, broken images, or skipped heading levels. Mobile targets are at least 44x44px. Home, Work, and About also reflow at 200% text size on a 360px viewport. |
| Reduced motion | PASS. Drawer changes use `gsap.set()` with no tween when reduced motion is enabled. A live preference change during opening settles directly to the requested state. Computed CSS transition durations are at most 0.01ms. |
| Content truth | PASS. All six original objective/role/impact strings match their source. Strengths, tools, contacts, and original images are retained. Experience and education come from the readable PDF. Unconfirmed items and claim provenance are recorded in `PLACEHOLDERS.md`. |
| Performance claims | Lighthouse and field Web Vitals: **not measured**. No score or Core Web Vitals value is claimed. |

Production preview also rendered Home, Work, About, and 404 successfully. Each has exactly one title and one description, with unique page titles.

## Control-by-control results

Repeated desktop, footer, Home, and About occurrences were checked. The machine-readable local click record is `.antislop-review/results.json`.

| Control | Result |
|---|---|
| Wordmark | Click -> `/`. |
| Header Work | Click -> `/work`; active underline and `aria-current`. |
| Header About | Click -> `/about`; active underline and `aria-current`. |
| Header Resume (PDF) | Click -> `/Resume.pdf` in a new tab; HTTP 200 and valid PDF signature. |
| Mobile Menu | Enter/click -> drawer opens and `aria-expanded` is true. |
| Mobile Close / Escape | Close -> drawer becomes hidden and inert; Escape restores toggle focus. Rapid repeated toggles settle correctly. |
| Mobile Work | Click -> `/work`; menu closes and page heading receives focus. |
| Mobile About | Click -> `/about`; menu closes. Also verified in the production preview. |
| Mobile Resume (PDF) | Click -> `/Resume.pdf` in a new tab; menu closes. Also verified in the production preview. |
| Drawer resize | Cross 640px and return -> drawer remains closed. |
| Hero See selected work | Click -> `/work`. |
| Hero Download resume (PDF) | Click -> valid PDF in a new tab. |
| Both View all work links | Click -> `/work`. |
| Read more about Nazwa | Click -> `/about`. |
| About See selected work | Click -> `/work`. |
| About Download resume (PDF) | Click -> valid PDF in a new tab. |
| All filter | Click -> 6 projects, pressed state true, count updates. |
| Marketing filter | Click -> 2 projects, pressed state true, count updates. |
| Branding filter | Click -> 1 project, pressed state true, count updates. |
| Content filter | Click -> 2 projects, pressed state true, count updates. |
| Campaigns filter | Click -> 2 projects, pressed state true, count updates. Reload preserves selection. |
| Unknown filter parameter | Load -> All selected and 6 projects. |
| Project case-study links | None shown for the six summary-only records. Direct URLs -> 404. |
| Contact Email Nazwa | Click -> `mailto:nazraza0408@gmail.com`, intercepted during QA; no message sent. |
| Plain email links | Click -> the same mailto address. |
| Contact Copy email | Click -> exact address in clipboard and polite inline confirmation. Denied clipboard -> inline fallback and mailto navigation. |
| Footer Copy email | Click -> exact address in clipboard on each page. Denied clipboard -> inline fallback and mailto navigation. |
| Contact and footer LinkedIn | Click -> `https://www.linkedin.com/in/zahra-nazwa` in a new tab, `noreferrer` and accessible new-tab hint. |
| Contact and footer Instagram | Click -> `https://instagram.com/nanza.azhhr` in a new tab, `noreferrer` and accessible new-tab hint. |
| Contact and footer Resume (PDF) | Click -> valid PDF in a new tab with accessible hint. |
| Footer Home / Work / About | Each click -> corresponding route. |
| Back to top | Click -> scroll position 0 and wordmark focus; native link destination is `#top`. |
| Skip to main content | Tab then Enter -> `main#main`. |
| Direct `/#contact` URL | Load -> contact band positioned below the sticky header, including when the Home chunk loads lazily. |
| 404 Return home | Click -> `/`. |
| 404 Browse work | Click -> `/work`. |
| Image failure | Invalid image bytes -> sized typographic cover, no broken image icon. |

## Anti Slop full delivery gate

Reading: editorial communications portfolio for recruiters, in a print-monograph style. **ENERGY 2 / RHYTHM 3 / MOTION 1.**

### Hard Gate

- R-02 PASS: the em-dash and banned-copy source scans return no matches.
- R-03 PASS: the four required widths and 200% text checks show no horizontal or text overflow; mobile tap areas meet 44px.
- R-17 PASS: original outcome claims retain their wording, carry owner provenance, and have source/timeframe reminders; no metrics were invented.
- R-18 PASS: no testimonial or testimonial avatar is published.
- R-23 PASS: only existing owner images are used; missing work images use explicit typographic covers.
- R-24 PASS: every visible navigation link has a tested destination; summary-only project rows do not link to thin pages.
- R-25 PASS: computed muted text contrast is 5.74:1 on paper and 5.25:1 on surface; paper-on-accent is 6.68:1. Interactive border contrast is 3.80:1 on paper. No text uses the border color.
- R-26 PASS: the click record covers navigation, filters, copy controls, external destinations, PDF, top, and 404 links; no fake form remains.
- R-27 PASS: Suspense provides a loading label; unknown routes and invalid images have working fallbacks; the Work list includes a named empty-filter/reset state.
- R-28 PASS: no FAQ or generic question section is present.
- R-32 PASS: browser keyboard checks reach every visible control, verify focus rings and skip link, and test Enter and Escape on mobile navigation.
- R-33 PASS: behavior is authored in repository React/CSS modules; the local automation only drives and inspects the browser. Formatting used an existing local Prettier installation.
- R-34 PASS: the specified single warm-light theme is used throughout, with no toggle or dark-mode branch.
- R-35 PASS: lint/build and the recorded Chrome click-through passed before handoff.
- R-36 PASS: no invented employer, date, testimonial, client, or performance score is published.
- R-37 PASS: the Design Read and explicit dials were declared before implementation, using `DESIGN.md`.
- R-38 PASS: the six restored projects match the original source; invented sample projects and HR work are excluded from the loader.
- R-39 PASS: controls are native, named, keyboard-operable, styled for interaction, and pointer-cursored; filters and menu expose state; image alt, live status, language, landmarks, and reduced motion are present.
- R-40 PASS: image frames reserve aspect ratios and intrinsic dimensions; priority portrait media is eager and visible; no blocking third-party head scripts or unmeasured performance claims were introduced.

### Purpose Gate

- R-01 PASS: no gradient/glow CSS; the palette follows the documented paper identity.
- R-04 PASS: no generic decorative icons or icon library was introduced.
- R-06 PASS: Newsreader and IBM Plex Sans follow the written type rationale; uppercase labels mark indices and metadata only.
- R-07 PASS: no decorative background grid; hairlines organize actual content rows.
- R-08 PASS: no decorative arrow convention on buttons.
- R-09 PASS: no capsule badge, pulsing dot, or repeated eyebrow above the h1.
- R-10 PASS: no glass or backdrop blur.
- R-12 PASS: no component shadows.
- R-13 PASS: no glow effects or decorative status lights.
- R-14 PASS: work uses ruled records and capabilities use text lists, without repeated floating cards.
- R-19 PASS: motion is limited to 220ms navigation/drawer feedback and the existing permitted image-load transition; reading and scrolling remain stationary/native.
- R-22 PASS: no generated or generic decorative illustrations.

### Liveliness

- Dials PASS: ENERGY 2 / RHYTHM 3 / MOTION 1 is declared and follows the design contract.
- Consistency PASS: the hero, project index, recessed capabilities, portrait split, and contact split have distinct compositions.
- Focal hierarchy PASS: the serif statement leads the opening; project titles and factual impact lead the archive.
- Whitespace PASS: fluid major bands and smaller fact groups follow the specified spacing tokens.
- Accent PASS: umber marks the primary action; labels, rules, project indices, and ordinary links use neutral roles.
- Identity PASS: tabular indices, hairlines, Newsreader type, and asymmetric splits repeat consistently.
- Design Read PASS: stated before editing and recorded above.

### Quality Locks

- C-1 PASS: each major visual decision has a written purpose above.
- C-2 PASS: every published control has verified behavior; no fake subscription or dead project link.
- C-3 PASS: sections contain Nazwa's actual work, skills, profile, or contact channels; unconfirmed process content is hidden.
- C-4 PASS: mobile, tablet, desktop, zoomed text, keyboard, reduced motion, invalid routes, and failed images are checked.
- C-5 PASS: no new outcome claims; exact original strings were compared against Git history and resume facts remain attributed.
- R-05 PASS: the five Home bands vary composition as prescribed, with no SaaS template sections.
- R-11 PASS: flat image frames and 2px control radii, with no pills.
- R-15 PASS: action labels name work, resume, profile, email, or navigation destinations.
- R-16 PASS: banned vocabulary scan returns no matches in UI source or metadata.
- R-20 PASS: MiMu, IKOM, Mealth, OPSY, KPM, and SDGs work supplies specific context rather than generic marketing promises.
- R-21 PASS: warm-light follows the explicit brand decision; no theme feature was deferred.
- R-29 PASS: existing documented paper/surface/ink/accent and supporting neutral tokens only.
- R-30 PASS: no third-party product or reference site was cloned.
- R-31 PASS: color, type, spacing, layout, geometry, imagery, and motion reasons are documented above.

UI, accessibility, mobile, and copywriting supplement checks pass for the published pages: prescribed palette and section rhythm, functional native controls and state feedback, 44px mobile targets, responsive reflow, visible focus, computed contrast, reserved media, no decorative emoji, specific actions, and no invented claims.

## Items still requiring owner content

`PLACEHOLDERS.md` lists project image exports, claim evidence and timeframe, project years, availability, current resume status, portrait approval/crop, narrative/process prose, social preview, and production domain. These are content follow-ups, not fabricated substitutes or hidden deployment actions.
