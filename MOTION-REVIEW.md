# Editorial motion review

## Preflight decision

Anti Slop is active in During mode, as requested by the owner. This review applies its rules; it is not a claim
that a separate approval service has run. The owner approved updating DESIGN.md and retaining Lenis.

Reading: an editorial communications portfolio for recruiters, with ENERGY 2 / RHYTHM 3 / MOTION 2.

| Proposed change | Preflight | Purpose and guardrail |
|---|---|---|
| Hero phrase sequence | PASS, R-19, R-31 | Introduce the actual headline as two readable phrases in under two seconds; one semantic h1; controls stay available. |
| SVG discipline index | PASS, R-04, R-07, R-22, R-23, R-31 | Connect four existing disciplines to their Work filters; native text links carry meaning, vector lines organize them; no invented logo or evidence. |
| Project frame reveal and rule draw | PASS, R-19, R-31 | Direct attention to the project artwork at entry; role and outcome remain readable; no universal fade-up preset. |
| Capability typography sequence | PASS, R-05, R-19 | Introduce the four existing discipline groups with a short stagger; no added claims, counters, or skill ratings. |
| About portrait opening | PASS, R-19, R-23 | Introduce the existing owner image as the composition changes from work to profile; no portrait alteration or decorative parallax. |
| Filter reflow | PASS, R-26, R-32, R-39 | Make project movement intelligible after a filter changes; count and pressed state update immediately; keyboard focus stays on the filter. |
| Lenis and GSAP clock | PASS, C-4, R-39 | Preserve the owner's scrolling choice while synchronizing trigger updates; live reduced motion tears both down. |

Base styles must render all content, animations must clean up on navigation, and keyboard focus must complete
any relevant reveal. No new dependency, palette, stock image, fake case study, or unverified fact is needed.

## Implemented motion

- Hero: two complete phrases reveal in 1.22 seconds. The existing headline is unchanged, and one h1 exposes its full accessible name. Supporting copy stays fully opaque. Keyboard focus completes the sequence.
- SVG index: five vector paths draw a branching editorial rule beside the four existing disciplines. Marketing, Branding, Content, and Campaigns are native links to their Work filters. The vector is decorative to assistive technology; the text links retain their names and 52px row targets.
- Projects: each ruled row gets a one-time horizontal frame opening, a small image scale correction, a rule draw, and a short inward text movement. The role and outcome remain at full contrast. Placeholder covers remain explicit rather than being replaced with fabricated artwork.
- Capabilities: the heading and short list in each existing discipline group enter in sequence, without ratings or made-up process steps.
- About: the original portrait frame opens vertically, giving the change from projects to profile a different rhythm.
- Work filters: Flip captures the current rows and animates them into their next positions. Counts and pressed states update immediately. Rapid repeated filtering and keyboard focus were checked.
- Scrolling: Lenis remains installed. It uses the GSAP ticker and notifies ScrollTrigger of scroll updates. Native touch momentum, keyboard navigation, skip links, anchors, and immediate route scroll/focus remain functional.

React cleanup reverts the media-scoped timelines and triggers. Live reduced motion restores fully readable base styles and removes Lenis. Timelines are fully built before attaching their triggers, avoiding an initialization race during direct hash navigation. Route bookkeeping now waits for the lazy page to settle before treating its initial anchor as handled.

The delivery checks also found and corrected two resilience issues. Reduced-motion CSS now sets `transition-property: none`, preventing the nominal 0.01ms duration from starting a one-frame opacity transition. The contact grid uses a shrinkable track, and text links allow long addresses to wrap at 200% text size without widening the page.

## Verification evidence

- `npm run lint` and `npm run build` pass with no application warnings.
- A browser check sampled hero transforms and SVG stroke offsets before and after entry; both visibly changed and settled within 1.6 seconds. It sampled project masks during scrolling and confirmed they finish with no retained clip.
- All four SVG discipline links opened the correct filtered archive: Marketing 2, Branding 1, Content 2, Campaigns 2. The route heading received focus.
- Flip row transforms were measured during filtering; immediate counts, keyboard focus, rapid repeated toggles, and final layout were verified.
- Three cycles through Home, Work, About, and 404 gave stable trigger counts of 8, 6, 1, and 0 respectively, with no accumulation.
- Enabling reduced motion during the hero removed every sampled transform, image mask, stroke offset, and page trigger. Lenis was destroyed. Filters updated without animation. Re-enabling motion restored Lenis.
- Home, Work, About, and 404 were checked at 360, 768, 1280, and 1920px. No horizontal overflow occurred during scroll or after settling. No text overflow, broken media, duplicate title, or extra h1 was found.
- Home, Work, and About reflow at 200% text size on a 360px viewport.
- The fully loaded font state was also checked at 200% text size with normal motion enabled. Home, Work, and About remain 360px wide with no overflowing element. Eight consecutive reduced-motion drawer open/close cycles return to hidden/zero-opacity immediately with no active tween.
- Direct `/#contact` skips the hero entrance and positions the band below the sticky header. This also passes in the production preview.
- The motion-specific browser run has zero runtime errors, console warnings, or schema warnings. Local evidence: `.antislop-review/motion-results.json` and `motion-*.png`.
- A production-browser recording is available at `.antislop-review/animation-preview.webm`. It shows the hero, smooth scrolling, project entrances, and archive filter movement.
- Existing metadata checks and mobile About/Resume checks pass on the production preview.
- Full control regression: PASS. The final Chrome run completed with zero errors/warnings, including keyboard navigation, all visible internal/external links, all filters, clipboard success/failure, mobile menu states, reduced motion, image failure, zoom, and 404 routes. The complete checklist and destination record are in `.antislop-review/qa.cjs` and `.antislop-review/results.json`.
- Banned-copy and effect scans return no matches; `git diff --check` passes. Existing project roles, objectives, outcomes, sources, and open content items are unchanged by this motion pass.
- Text contrast was recomputed: muted-on-paper 5.74:1, muted-on-surface 5.25:1, paper-on-accent 6.68:1. New animations do not lower text opacity.
- Lighthouse, field Web Vitals, and low-end device frame-rate measurements: **not measured**. No performance score or 60fps claim is made.

## Anti Slop delivery gate

### Control checks

| Control | Result |
|---|---|
| Wordmark and footer Home | Click -> `/`. |
| Header/footer Work | Click -> `/work`. |
| Header/footer About | Click -> `/about`. |
| Hero See selected work and both View all work links | Click -> `/work`. |
| Read more about Nazwa | Click -> `/about`. |
| Hero/About Download resume (PDF), header/contact/footer Resume (PDF) | Click -> valid `/Resume.pdf` in a new tab; PDF header checked. |
| SVG Marketing | Click -> `/work?discipline=marketing`, two records. |
| SVG Branding | Click -> `/work?discipline=branding`, one record. |
| SVG Content | Click -> `/work?discipline=content`, two records. |
| SVG Campaigns | Click -> `/work?discipline=campaign`, two records. |
| All filter | Click -> six records and updated pressed/count state. |
| Marketing filter | Click -> two records; visible reflow. |
| Branding filter | Click -> one record; visible reflow. |
| Content filter | Click -> two records; visible reflow. |
| Campaigns filter | Click -> two records; visible reflow. Reload preserves selection. |
| Mobile Menu/Close | Enter or click -> opens/closes; Escape restores toggle focus; desktop resize closes it. |
| Mobile Work/About | Click -> route; menu closes. |
| Mobile Resume | Click -> PDF in new tab; menu closes. |
| Contact and footer Copy email | Click -> exact address on clipboard and polite success text; simulated denial -> inline fallback and mailto action. |
| Email address and Email Nazwa links | Click -> `mailto:nazraza0408@gmail.com`; intercepted during testing, no message sent. |
| Contact/footer LinkedIn | Click -> expected LinkedIn URL in new tab with `noreferrer` and accessible hint. |
| Contact/footer Instagram | Click -> expected Instagram URL in new tab with `noreferrer` and accessible hint. |
| Back to top | Click -> Lenis returns to top and focuses wordmark. |
| Skip to main content | Tab and Enter -> `main#main`. |
| 404 Return home / Browse work | Click -> `/` and `/work` respectively. |
| Summary-only project URL | Direct visit -> 404; no thin case-study link is rendered. |
| Direct contact hash | Load -> contact below sticky header; no hero entrance. |

External navigation was intercepted to check destinations; remote profile availability or login state was not claimed. No email was sent. All repeated visible instances are covered by the local click record.

The following checks apply the skill's rules directly. They are not a claim of independent approval by an external service. The owner-approved design contract is ENERGY 2 / RHYTHM 3 / MOTION 2.

### Hard Gate

- R-02 PASS: the source scan finds no em dash or banned UI vocabulary; the headline retains its exact original wording.
- R-03 PASS: four viewport widths plus 200% text checks show no overflow; animation-time layout was also sampled, not just the final frame.
- R-17 PASS: no new outcome numbers or performance statistics; the four filter counts come directly from published project data.
- R-18 PASS: no testimonial, invented quote, or testimonial avatar was introduced.
- R-23 PASS: the owner authorized vector work; the SVG organizes existing discipline links and does not invent a logo, portrait, project image, or proof of work.
- R-24 PASS: every SVG index destination was clicked and matched its Work filter; existing routes remain present.
- R-25 PASS: palette contrast was recomputed and new text animation keeps full opacity; no new text/background pair was introduced.
- R-26 PASS: the vector index navigates; filter buttons update real records and counts; animation adds no inert pseudo-controls.
- R-27 PASS: existing loading, 404, image-failure, and empty-filter/reset handling remain in source; base styles show complete content without GSAP effects.
- R-28 PASS: no FAQ was introduced.
- R-32 PASS: filter activation with Enter retains focus; route navigation focuses the heading; reveals finish on relevant focus. The earlier keyboard checks are repeated in the control regression.
- R-33 PASS: React, CSS, and SVG features are written directly in source. Browser scripts inspect and exercise the implementation; they do not patch it. Prettier only formats authored source.
- R-34 PASS: one warm-light theme remains, as explicitly specified.
- R-35 PASS: the app was linted, built, run, measured through animation states, and exercised in Chrome. Control-level evidence is recorded separately below.
- R-36 PASS: no unmeasured score, claimed frame rate, unsupported skill, or invented customer result was added.
- R-37 PASS: the revised Design Read and dials were declared before implementation, after explicit owner approval to update the motion specification.
- R-38 PASS: existing project facts and owner assets remain; vector paths represent navigation structure rather than fictional work.
- R-39 PASS: native named controls, pressed/expanded state, focus feedback, sized media, and live reduced-motion teardown are preserved. No animation loops or runs longer than two seconds.
- R-40 PASS: SVG dimensions and image aspect-ratio frames reserve space; priority media stays eager; no blocking third-party script or unmeasured performance claim was introduced.

### Purpose Gate

- R-01 PASS: no gradient or glow; existing documented color tokens only.
- R-04 PASS: no generic icons; SVG branch lines group the real discipline links and serve the written navigation purpose.
- R-06 PASS: Newsreader normal/italic and IBM Plex Sans follow the existing editorial typography rationale; tabular indices support scanning.
- R-07 PASS: no background pattern; the small vector branch belongs only to the discipline index.
- R-08 PASS: no decorative arrow pattern was added to buttons or links.
- R-09 PASS: no capsule, eyebrow badge, or decorative status dot.
- R-10 PASS: no glass or blur.
- R-12 PASS: no shadows.
- R-13 PASS: no glow or pulsing decoration.
- R-14 PASS: the ruled work index and typographic capabilities remain; no uniform floating cards.
- R-19 PASS: distinct phrase, vector, image-frame, portrait, and layout-change sequences match MOTION 2, run once, and have the written purposes above.
- R-22 PASS: no generic illustration, stock substitute, or fabricated mockup. Vector lines express the actual navigation index.

### Liveliness

- Dials PASS: ENERGY 2 / RHYTHM 3 / MOTION 2 is explicit in DESIGN.md and this preflight.
- Consistency PASS: visible entry and filter motion matches 2; there is no parallax, pinning, takeover, or motion-heavy background.
- Focal hierarchy PASS: hero phrases lead the opening; project artwork and outcomes lead the work rows. Facts remain readable during movement.
- Whitespace PASS: the existing fluid spacing and asymmetric grid are retained without animated layout collapse.
- Accent PASS: umber stays on the primary action; the new SVG and index text use neutral tokens.
- Identity PASS: the vector branch, drawn project rules, tabular indices, and serif phrases extend the print-index motif.
- Design Read PASS: declared before editing; the preflight purpose decisions are recorded at the start of this file.

### Quality Locks

- C-1 PASS: each motion choice has a written content or navigation purpose.
- C-2 PASS: no new decorative element pretends to be an action; index links and filters have real behavior.
- C-3 PASS: no new marketing section or filler content; motion uses the existing project, skill, and profile material.
- C-4 PASS: route cleanup, rapid filtering, direct hashes, reduced motion, four widths, zoomed text, and image/layout resilience are exercised.
- C-5 PASS: no new factual claims or fabricated image evidence.
- R-05 PASS: the existing varied five-band composition remains; movement differs by content instead of applying one template entrance everywhere.
- R-11 PASS: no radius changes, pills, or floating cards.
- R-15 PASS: original action-specific CTAs remain; SVG link names are actual discipline filters.
- R-16 PASS: banned-copy scan returns no matches in UI source or metadata.
- R-20 PASS: the motion introduces Nazwa's actual disciplines and project records, rather than generic slogans or fabricated portfolio imagery.
- R-21 PASS: the fixed warm-light theme follows the explicit owner design direction.
- R-29 PASS: no palette additions.
- R-30 PASS: no third-party website was cloned.
- R-31 PASS: color, type, layout, spacing, vector grouping, and each animated state have a documented reason in the spec and preflight.

UI, human/accessibility, mobile-layout, and copywriting supplements: the motion uses the prescribed palette and type, preserves native semantics and focus, responds to live reduced motion, retains reserved media frames, and adds no copy claims or decorative emoji. Contrast and responsive results are recorded above.
