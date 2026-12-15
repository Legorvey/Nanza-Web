# Expressive motion review

The owner explicitly approved a stronger motion direction, including floating and parallax, after finding
the previous two passes too subtle. Anti-slop remains active during planning, implementation, and review.
This revision supersedes the motion limits in earlier review records. No facts or project evidence changed.

Design read: an editorial communications portfolio for recruiters, with a paper-sheet visual language.
Dials: ENERGY 2 / RHYTHM 3 / MOTION 3.

## Written purpose and scope

| Effect | Purpose | Boundaries |
| --- | --- | --- |
| Page turn | Make a change of page unmistakable, using the existing print identity | 850ms horizontal opening; 500ms outgoing recession; fixed masthead; no delay before routing |
| Repeatable headings | Orient readers as they enter a section from either direction | 950ms mask and 36px movement; body copy stays opaque; keyboard input completes entrances |
| Image parallax | Bring real project evidence and the portrait forward from the reading plane | At most 36px each direction within reserved image frames; tablet/desktop only |
| Figure hover | Give the work being inspected a clear foreground position | Lift 10px, rotate 1.25 degrees, zoom to 1.2; return on pointer leave; no idle loop |
| Controls and links | Acknowledge the destination or action under the pointer | Buttons lift 4px, press by 1px; links shift 5px; existing fills and underline feedback retained |
| Upward revisit | Re-establish returning project and capability groups | 38px movement over 950ms, with open image frames and opaque facts |

Native View Transitions use the installed React Router version's supported data-router API. Unsupported
browsers retain navigation and heading entrances. Initial GSAP entrances are completed when native route
snapshots take over, so the two animation systems do not hide the same content. Scroll position and heading
focus settle in a layout effect before snapshots. The page has an opaque paper background and fixed snapshot
geometry to prevent transparent overlapping copy or a long vertical reveal on tall pages.

No dependency was added. Vite splits application and vendor bundles without raising its warning threshold.
Hover timelines, parallax triggers, heading timelines, and listeners revert on navigation, filter changes,
and live reduced-motion changes. All movement is finite or directly responds to scrolling.

## Definition of Done

| Check | Evidence |
| --- | --- |
| Lint and build | PASS: both commands succeed without warnings |
| Browser and schema | PASS: no browser console errors, warnings, or schema warnings across the checked routes |
| Slop scan | PASS: source scans find no banned copy, em dashes, forbidden effects/dependencies, shadows, dead links, or exposed placeholders |
| Keyboard | PASS: every visible control reached by Tab with a solid outline; skip link reaches main; Enter opens mobile menu; Escape closes and restores focus |
| Control behavior | PASS: all visible links and buttons exercised; detailed results below |
| Responsive | PASS: 360, 768, 1280, and 1920px; no horizontal or text overflow; Home, Work, and About also pass 200% text at 360px |
| Reduced motion | PASS: live preference change removes ScrollTriggers, Lenis, image translation/scale, and figure hover transforms; native transition animations are disabled |
| Content truth | PASS for this edit: content records, claims, sources, and PLACEHOLDERS.md unchanged |
| Performance | Lighthouse and Web Vitals: not measured |

## Control results

| Control | Result |
| --- | --- |
| Work / About in header and footer | Correct route, heading focus and top positioning; native page-turn animation where supported |
| Wordmark / Home links | Home route |
| See selected work / View all work | Work route |
| Read more about Nazwa | About route |
| Hero discipline links | Correct Work filter and pressed state |
| All / Marketing / Branding / Content / Campaigns | 6 / 2 / 1 / 2 / 2 projects with immediate count; reflow and hover survive repeated filtering |
| Mobile Menu / Close / Escape | Correct visibility and expanded state, focus restoration, stable rapid toggles and breakpoint changes |
| Every Resume (PDF) link | New tab with correct URL; valid PDF response |
| LinkedIn / Instagram | Correct destination, new-tab hint and noreferrer; remote responses intercepted for QA |
| Every email link | Correct mailto address; intercepted without sending email |
| Contact / footer Copy email | Exact clipboard text and inline live confirmation; denied clipboard triggers fallback |
| Back to top | Scroll zero and wordmark focus |
| Skip link | Main focus |
| 404 Home / Work | Correct destination |
| Case-study links | None currently render; all six summary-only URLs correctly show 404 |

## Scoped anti-slop delivery gate

- PASS R-19 and R-31: each effect has a written content or interaction purpose, finite duration, and scope.
- PASS R-03, R-25, R-32, R-35, R-39, C-2 and C-4: responsive/keyboard/control checks above; palette and
  solid focus rings retained; live reduced motion removes new movement; unsupported-browser fallback tested.
- PASS R-02, R-15, R-16, R-17, R-18, R-23, R-36 and R-38: no copy, claims, or assets invented; clean scan.
- PASS R-40: existing image dimensions and frame ratios preserved; no new media or unmeasured performance claim.
- PASS liveliness: declared MOTION 3 is visible through page turns, image depth and hover response; existing
  asymmetry, serif focal points, umber accent, indices, and ruled rows preserve the portfolio's identity.
- Untouched blocks: content facts, route inventory, palette, typography, section compositions, and media assets.

Browser evidence is in the ignored `.antislop-review/` directory: `results.json`, `expressive-results.json`,
`expressive-hover.png`, `expressive-page-turn.png`, and `expressive-preview.webm`.
