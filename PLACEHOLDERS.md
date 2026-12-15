# Items waiting on the owner

These items are not permission to invent content. Unconfirmed availability, HR services, project dates, unapproved candidate assets, and unapproved project drafts stay out of the production UI.

## Publication status of Phase 3 project drafts (`src/content/projects/_drafts/`)

All 9 records from `Nazwa-Website-Content-Pack` are staged in `src/content/projects/_drafts/` with `published: false` (previewable in local dev via `?drafts=1` and excluded from production builds). The 6 legacy project files in `src/content/projects/` preserve their existing published state until owner approval.

| Order | Slug | Organization | Featured | Draft status | Case study ready |
|---:|---|---|---|---|---|
| 1 | `alfamart` | Alfamart / Alfakarir | yes (1st) | Staged (`published: false`) | yes |
| 2 | `mimu` | Matchachie Matchachu (MiMu) | yes (2nd) | Staged (`published: false`) | yes |
| 3 | `hunterstarr` | Hunterstarr | yes (3rd) | Staged (`published: false`) | yes (text-led) |
| 4 | `ikom-channel` | IKOM Channel | yes (4th) | Staged (`published: false`) | yes |
| 5 | `opsy-store` | OPSY Store | no | Staged (`published: false`) | yes |
| 6 | `mealth-wellness` | Mealth Wellness | no | Staged (`published: false`) | yes |
| 7 | `kpm-telkom` | Korps Protokoler Mahasiswa (KPM) | no | Staged (`published: false`) | yes |
| 8 | `sdgs-renewable-energy` | SDGs 7 Renewable Energy | no | Staged (`published: false`) | yes |
| 9 | `family-health-communication` | Family Health Communication | no | Staged (`published: false`) | yes (text-led) |

## Content and facts awaiting confirmation

- [ ] [TODO: confirm] **MiMu official title:** Updated portfolio says `Co-Founder & Chief Branding Officer`; ATS CV says `CEO`. Draft uses neutral `Co-Founder · Brand & Marketing` until confirmed.
- [ ] [TODO: confirm] **Ongoing roles status:** Confirm whether `Matchachie Matchachu (MiMu)` (`October 2025 – present`) and `Mealth Wellness` (`January 2026 – present`) remain active, and confirm current MiMu branch count/status.
- [ ] [TODO: confirm] **Publication approval for the 9 Phase 3 drafts** and synchronized `about`, `capabilities`, `experience`, and `education` updates (`src/content/_drafts/`).
- [ ] [TODO: confirm] **Alfamart metric attribution:** Distinction preserved between single-post `360K+` views, campaign-level `900+` registrations, team/account `+48K` follower growth, and owner-reported `58` branches / `6 / week` cadence / `7` events. Confirm final public wording.
- [ ] [TODO: confirm] **MiMu & IKOM & Hunterstarr & SDGs 7 metrics:** Confirm public wording and source notes (`70–200` cups sold, `70%+` ROI in Tasikmalaya without verified calculation, `5.2M+` single-item views, `79K+` / `10K+` established audience counts, `100K+` views, `1.5M+` impressions, `20+` residents educated).
- [ ] [TODO: confirm] **Public Resume (`public/Resume.pdf`):** Review separately before replacing the existing public PDF with any newer CV (private ATS CV identifiers remain excluded).
- [ ] [TODO: confirm] **Current availability:** No availability line is published until confirmed.
- [ ] [TODO: confirm] **HR / Human Capital:** Leave out unless confirmed with supporting work.
- [ ] [TODO: confirm] **Instagram link suitability** (`https://instagram.com/nanza.azhhr`) for the professional portfolio.
- [x] **Custom brand mark and favicon:** Approved `N.` mark integrated across `Header`, `Footer`, and `index.html` (`/images/favicon.png`, `/favicon.ico`, `/apple-touch-icon.png`).
- [ ] [TODO: confirm] **Production canonical domain:** Placeholder `public/sitemap.xml` (`https://example.com`) was removed before release; generate `public/sitemap.xml` and update `public/robots.txt` once the live production domain is confirmed.

## Approved assets

| Asset | Path | Dimensions | Usage |
|---|---|---|---|
| Formal portrait | `public/images/nazwa-formal-portrait.png` | `817 × 1075` | Approved for About and profile sections (not hero). Preserved at native aspect ratio. |
| Existing MiMu cover | `public/images/projects/mimu.jpg` | `800 × 450` | Preserved unchanged; hero artwork uses a specific crop of this image. |

## Candidate assets awaiting owner approval (`Nazwa-Website-Content-Pack/assets/review/`)

All 21 candidate assets remain outside `public/` and out of production code until the owner reviews permission, privacy, people depicted, and image resolution at full size:

| Project | Candidate file (in local staging pack) | Dimensions | Source | Status |
|---|---|---:|---|---|
| `alfamart` | `assets/review/alfamart/recruitment-on-camera.jpeg` | `1078 × 1800` | Nazwa_Portfolio_Updated.pdf p. 3 | `owner_review_required` |
| `alfamart` | `assets/review/alfamart/alfability-interview.jpeg` | `1062 × 1800` | Nazwa_Portfolio_Updated.pdf p. 3 | `owner_review_required` |
| `alfamart` | `assets/review/alfamart/seminar-coverage.jpeg` | `1350 × 1800` | Nazwa_Portfolio_Updated.pdf p. 3 | `owner_review_required` |
| `alfamart` | `assets/review/alfamart/corporate-event.jpeg` | `1350 × 1800` | Nazwa_Portfolio_Updated.pdf p. 3 | `owner_review_required` |
| `alfamart` | `assets/review/alfamart/published-content-feed.jpeg` | `1800 × 1431` | Nazwa_Portfolio_Updated.pdf p. 4 | `owner_review_required` |
| `mimu` | `assets/review/mimu/product-packaging.jpeg` | `318 × 412` | Nazwa_Portfolio_Updated.pdf p. 5 | `owner_review_required` |
| `mimu` | `assets/review/mimu/popup-promotion.jpeg` | `329 × 412` | Nazwa_Portfolio_Updated.pdf p. 5 | `owner_review_required` |
| `mimu` | `assets/review/mimu/customer-interaction.jpeg` | `329 × 412` | Nazwa_Portfolio_Updated.pdf p. 6 | `owner_review_required` |
| `mimu` | `assets/review/mimu/team-activation.jpeg` | `329 × 412` | Nazwa_Portfolio_Updated.pdf p. 6 | `owner_review_required` |
| `ikom-channel` | `assets/review/ikom-channel/on-camera-reporting.jpeg` | `723 × 379` | Nazwa_Portfolio_Updated.pdf p. 8 | `owner_review_required` |
| `ikom-channel` | `assets/review/ikom-channel/studio-production.jpeg` | `405 × 348` | Nazwa_Portfolio_Updated.pdf p. 8 | `owner_review_required` |
| `ikom-channel` | `assets/review/ikom-channel/campus-coverage.jpeg` | `297 × 347` | Nazwa_Portfolio_Updated.pdf p. 8 | `owner_review_required` |
| `opsy-store` | `assets/review/opsy-store/footwear-assortment.jpeg` | `870 × 408` | Nazwa_Portfolio_Updated.pdf p. 9 | `owner_review_required` |
| `opsy-store` | `assets/review/opsy-store/social-promotion.jpeg` | `738 × 540` | Nazwa_Portfolio_Updated.pdf p. 9 | `owner_review_required` |
| `mealth-wellness` | `assets/review/mealth-wellness/team-consultation.jpeg` | `435 × 751` | Nazwa_Portfolio_Updated.pdf p. 10 | `owner_review_required` |
| `mealth-wellness` | `assets/review/mealth-wellness/yoga-activities.jpeg` | `274 × 311` | Nazwa_Portfolio_Updated.pdf p. 10 | `owner_review_required` |
| `mealth-wellness` | `assets/review/mealth-wellness/content-direction.jpeg` | `274 × 419` | Nazwa_Portfolio_Updated.pdf p. 10 | `owner_review_required` |
| `kpm-telkom` | `assets/review/kpm-telkom/gemastik.jpeg` | `681 × 421` | Nazwa_Portfolio_Updated.pdf p. 11 | `owner_review_required` |
| `kpm-telkom` | `assets/review/kpm-telkom/protocol-team.jpeg` | `244 × 421` | Nazwa_Portfolio_Updated.pdf p. 11 | `owner_review_required` |
| `kpm-telkom` | `assets/review/kpm-telkom/event-coverage.jpeg` | `431 × 421` | Nazwa_Portfolio_Updated.pdf p. 11 | `owner_review_required` |
| `sdgs-renewable-energy` | `assets/review/sdgs-renewable-energy/community-team.jpeg` | `572 × 434` | Nazwa_Portfolio_Updated.pdf p. 12 | `owner_review_required` |

**Projects intentionally without imagery:** `hunterstarr` (no assets supplied; prepared for text-led presentation) and `family-health-communication` (no assets supplied; prepared for text-led presentation; never publish patient imagery or private health details). **Social preview:** `public/images/og.jpg` (`1200 × 630`) still pending.
