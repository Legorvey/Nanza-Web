# Motion polish review

Scope: extend the existing editorial motion with owner-approved upward revisits, inner-page entrances,
and link feedback. No dependencies, facts, images, sections, palette, or layout were added.

Design read: editorial communications portfolio for recruiters, in a print brand-book style.
ENERGY 2 / RHYTHM 3 / MOTION 2. Anti-slop applied during planning and implementation, then reviewed.

## Purpose gate

| Change | Purpose and limits | Result |
| --- | --- | --- |
| Upward revisit | Re-establish a returning content group with a 12px settling movement over 650ms. Do not close masks or fade facts. Skip focused groups. | PASS R-19 |
| Inner-page entrance | Orient navigation with an 18px heading movement and 10px lead movement. Complete within 700ms, while routing, focus, and controls work immediately. | PASS R-19, R-24, R-32 |
| Link feedback | Interpolate underline spacing and thickness to identify the hovered or focused destination. Keep the existing control fills and palette. | PASS R-25, R-26, R-39 |
| Lifecycle | Scope GSAP callbacks to their React media context, revert on unmount or live reduced-motion change, and reuse the existing Lenis clock. | PASS C-4, R-39 |

## Definition of Done evidence

1. PASS: `npm run lint` and `npm run build`, no warnings from either command.
2. PASS: Chromium browser console collected no errors, warnings, or schema warnings on Home, Work, About,
   unknown routes, and all six summary-only project URLs (which correctly show 404).
3. PASS: repository scans for banned copy, em dashes, forbidden effects/dependencies, dead links, exposed
   placeholders, and shadows returned no matches in the specified source paths.
4. PASS: keyboard-only traversal on Home, Work, About, and 404 reached every visible control with a solid
   focus outline and pointer cursor. Skip link reaches main. Mobile menu opens by Enter, closes by Escape,
   and restores toggle focus. Route changes focus the heading and scroll to the top.
5. PASS: the control checks below exercised every visible link instance and button on the checked routes.
6. PASS: 360px, 768px, 1280px, and 1920px checks found no horizontal overflow or text escaping containers,
   both during scroll motion and after settling. Home, Work, and About also passed 200% text at 360px.
7. PASS: reduced motion removes ScrollTriggers and Lenis, restores transforms/masks/strokes, and disables
   CSS transitions. Tested during hero playback, drawer opening, and upward revisit playback.
8. PASS for this edit: content files and PLACEHOLDERS.md were not changed. Existing facts and pending
   owner confirmations remain as supplied.
9. Lighthouse and Web Vitals: not measured.

## Controls checked

| Control | Result |
| --- | --- |
| Header Work / About | Correct route, animated heading, heading focus, scroll top |
| Wordmark / footer Home | Home route and existing hero entrance |
| See selected work / View all work | Work route |
| Read more about Nazwa | About route |
| Marketing / Branding / Content / Campaigns in hero | Correct Work query and pressed filter; 2 / 1 / 2 / 2 projects |
| All / Marketing / Branding / Content / Campaigns filters | Immediate count and pressed state; 6 / 2 / 1 / 2 / 2 projects; animated reflow |
| Rapid filter toggles | Correct final list, normal flow, no overflow |
| Mobile Menu / Close | Drawer opens and closes; rapid toggles settle; Escape restores focus |
| Header, hero, About, contact, and footer resume links | New tab at /Resume.pdf; valid PDF response |
| Every LinkedIn / Instagram link | Expected new-tab destination with noreferrer and accessible hint; external responses intercepted in QA |
| Every email link | Correct mailto address; intercepted without sending email |
| Contact / footer Copy email | Exact address copied and inline live confirmation |
| Copy email with clipboard denied | Inline fallback and mailto assignment |
| Back to top | Scroll zero and wordmark focus |
| Skip to main | Main focus |
| 404 Home / Work | Correct route |
| Case study links | None currently render, as all six projects have summary-only content |

## Scoped anti-slop delivery gate

- PASS R-03, R-32, R-35, C-2, C-4: responsive and keyboard checks above; every control has real behavior.
- PASS R-19, R-31: written purposes above; small finite sequences, no loops or universal fade-up preset.
- PASS R-25, R-39: existing verified colors retained, full text opacity, visible outlines, native controls,
  44px mobile targets, equivalent link focus feedback, live reduced-motion cancellation.
- PASS R-02, R-15, R-16, R-17, R-18, R-23, R-36, R-38: no content or evidence added; clean source scan.
- PASS R-40: existing sized image frames retained; no new media or performance claims.
- PASS liveliness: existing asymmetric compositions, serif focal headings, umber accent, index numbers,
  and ruled work rows retained; motion follows the declared dials.
- Untouched blocks outside this edit: copy, factual content, media assets, palette, typography, layout,
  loading/error content, and route inventory. Existing behavior was regression-checked as listed above.

Browser evidence: `.antislop-review/results.json`, `motion-results.json`, and `revisit-results.json`.
Screenshots include `scroll-up-in-motion.png` and responsive route captures in that ignored directory.
The working tree already contained extensive uncommitted changes before this task; this motion pass remains
uncommitted to avoid bundling those changes into a new commit.
