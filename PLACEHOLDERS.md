# PLACEHOLDERS.md

Master checklist of missing image assets, unconfirmed facts, and placeholder content waiting on the owner.

## 1. Image Asset Checklist

Target formats: **WebP** or **AVIF** preferred (JPEG fallback where noted). Keep image dimensions at 2x display size for crisp rendering while staying under the max file size budget.

| Slot | Target File Path | Aspect Ratio | Target Dimensions (px) | Format | Max Size | Where It Appears |
|---|---|---|---|---|---|---|
| Owner portrait | `public/images/portrait.webp` | `4:5` | `1200x1500` | WebP / AVIF | `250 KB` | Home (`AboutTeaser`), `/about` |
| Social sharing preview (OG) | `public/images/og.jpg` | `1.91:1` | `1200x630` | JPG / WebP | `300 KB` | `<meta property="og:image">` in `index.html` |
| Project cover (widescreen) | `public/images/projects/<slug>/cover.webp` | `16:9` | `2400x1350` | WebP / AVIF | `350 KB` | Home (`SelectedWork`), `/work`, `/work/:slug` header |
| Case study full-width visual | `public/images/projects/<slug>/<name>.webp` | `16:9` or `3:2` | `2400x1350` or `2400x1600` | WebP / AVIF | `350 KB` | `ImageBlock` (`layout: 'full'`) |
| Case study contained visual | `public/images/projects/<slug>/<name>.webp` | `4:3` or `3:2` | `1600x1200` or `1800x1200` | WebP / AVIF | `250 KB` | `ImageBlock` (`layout: 'contained'`) |
| 2-column gallery frame | `public/images/projects/<slug>/<name>.webp` | `4:3` | `1600x1200` | WebP / AVIF | `250 KB` | `GalleryBlock` (`columns: 2`) |
| 3-column square gallery tile | `public/images/projects/<slug>/<name>.webp` | `1:1` | `1200x1200` | WebP / AVIF | `200 KB` | `GalleryBlock` (`columns: 3`) |
| Portrait campaign / spotlight frame | `public/images/projects/<slug>/<name>.webp` | `4:5` | `1200x1500` | WebP / AVIF | `220 KB` | `GalleryBlock` (`ratio: '4:5'`) |

**Existing asset note:**
- `public/images/projects/mimu.jpg` is currently `800x450` (`16:9`). If used as a featured project cover or full-width case study visual, supply a higher-resolution export (`2400x1350` recommended) or keep it in contained layouts only.

## 2. Copy, Links & Configuration Waiting on Confirmation

- [ ] **Availability line (`src/content/site.config.js`):** Currently `availability.enabled: false` because the previous "Q3 2026 Internships" text is out of date. Set `enabled: true` and provide current availability copy if desired.
- [ ] **Instagram link (`src/content/site.config.js`):** Confirm whether `https://instagram.com/nanza.azhhr` is professional/portfolio-appropriate for recruiters, or remove it from `socials`.
- [ ] **Resume file (`public/Resume.pdf`):** Confirm that the PDF at `public/Resume.pdf` is your latest version.
- [ ] **About narrative (`src/content/about.js`):** Replace the `[PLACEHOLDER]` second intro paragraph and the 3 `[PLACEHOLDER]` items in `howIWork` with your real perspective and process.
- [ ] **Experience timeline (`src/content/experience.js`):** Replace the 2 `[PLACEHOLDER]` role entries with verified roles, organizations, date ranges, and outcomes from `public/Resume.pdf`.
- [ ] **Education period (`src/content/education.js`):** Confirm enrollment/graduation years for Telkom University (`period` and optional `notes`).
- [ ] **Placeholder case studies (`src/content/projects/`):** Replace the 3 seed files (`placeholder-brand-identity.js`, `placeholder-marketing-campaign.js`, `placeholder-hr-employer-branding.js`) with real case studies, then set `showPlaceholders: false` in `src/content/site.config.js` (or delete the placeholder files).
- [ ] **Production domain (`public/sitemap.xml`):** Replace `https://example.com` with your live Vercel domain once deployed.

## 3. Unverified Items Carried From the Original Site

The previous single-page site listed 6 projects without detailed case study documentation or source verification. They were NOT auto-published so unverified claims do not ship:

1. **Social Media Campaign: Matchachie "MiMu"** (Chief Branding Officer & Content Strategist)
   - Claim needing source/timeframe: *"Expanded from an initial concept into two active branches and achieved the highest sales during university Market Day."*
2. **Content Strategy: IKOM Channel** (News Producer & Multimedia Staff)
   - Claim needing source/timeframe: *"Produced content reaching 100,000+ views and 1.5 million impressions."*
3. **Instagram Marketing Strategy: Mealth Wellness** (Marketing Consultant)
   - Missing: year, deliverables, metrics, and project images.
4. **E-Commerce & Retail Strategy: OPSY Store** (Chief Marketing Officer)
   - Missing: year, specific sales/reseller figures, and project images.
5. **Digital Communication: KPM Telkom University** (Communication & Information Division)
   - Missing: year, event names, deliverables, and project images.
6. **Community Campaign: SDGs 7 Renewable Energy** (Project Initiator & Campaigner)
   - Missing: year, partner names, community reach figures, and project images.
