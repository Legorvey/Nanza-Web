# Nazwa Az Zahra portfolio

An editorial communications portfolio for a Communication Science student at Telkom University. The work covers marketing, branding, content production, and community campaigns.

## Development

React 19, Vite 8, React Router 7, vanilla CSS, and oxlint. Newsreader and IBM Plex Sans are self-hosted. GSAP handles the hero sequence, SVG discipline index, project and portrait reveals, filter reflow, navigation underlines, and mobile drawer. Lenis provides smooth wheel scrolling while retaining native touch momentum and keyboard scrolling.

Run these separately in PowerShell:

```powershell
npm install
npm run dev
```

Check and preview the production build:

```powershell
npm run lint
npm run build
npm run preview
```

## Content and routes

- `/`: introduction, three featured projects, capabilities, profile, and contact.
- `/work`: all six original projects, filtered by discipline. Objectives, roles, and impacts appear inline.
- `/about`: profile, resume-sourced experience and education, strengths, tools, and contact.
- `/work/:slug`: available only when a published project includes real prose in `story.approach` or `story.execution`. Current projects are summary-only and these URLs correctly show the 404 page.
- Unknown routes show a 404 page with working Home and Work links.

Facts, project records, and interface copy live in `src/content/`. Resume experience and education come from `public/Resume.pdf`. Project roles, objectives, and impacts retain the original site wording, recovered from Git history. Source/timeframe reminders stay in content notes and [PLACEHOLDERS.md](PLACEHOLDERS.md); reminder markers are never rendered.

The three former sample project files remain in `src/content/projects/_placeholder-*.js` for reference. The underscore excludes them from the loader, and each is unpublished. HR and Human Capital are excluded from the public portfolio pending owner confirmation. The process section remains hidden until the owner supplies it.

## Add a project

1. Copy `src/content/projects/_template.js` to `<slug>.js`. The lowercase kebab-case slug must match the filename.
2. Fill in `title`, `organization`, `role`, `disciplines`, `summary`, `objective`, and `impact`. Summary is at most 160 characters. Allowed disciplines: `marketing`, `branding`, `content`, `campaign`.
3. Add only confirmed facts. Omit unknown years, metrics, quotes, and links. Each metric needs a source and timeframe in `note`.
4. Put approved images in `public/images/projects/<slug>/`. The list uses a 4:3 frame; target 1600x1200. Missing images use typographic covers. No stock or generated substitutes.
5. Set `published: true`. For Home, set `featured: true` and ascending `order`.
6. Add a case-study narrative only when there is real material. Stages appear in order: context, problem, approach, execution, outcome, retrospective. Text, image, gallery, video, and quote blocks are supported. External project links use `{ label, href }`.
7. Run lint and build, then check the dev console for schema warnings and verify the new entry in the browser. Component edits are unnecessary.

## Design and motion

[DESIGN.md](DESIGN.md) sets ENERGY 2 / RHYTHM 3 / MOTION 3: warm paper, umber, editorial serif type, tabular indices, hairline rules, asymmetric layouts, and expressive animation. The owner approved the stronger motion after finding the earlier passes too subtle.

The hero reveals two complete phrases and draws an SVG index linking to the four Work filters. Native page transitions open the incoming page like a paper sheet while holding the masthead steady. Headings reveal in both scroll directions; project frames open horizontally and the portrait vertically on direct visits. Image crops respond to scrolling on tablet/desktop. Hovering a project or portrait lifts and tilts its figure, while buttons lift and text links shift toward their destinations. GSAP Flip animates filtered archive rows. These finite effects serve the existing content; there are no unattended loops or forced scroll stops.

Lenis and ScrollTrigger share the GSAP ticker. React cleanup reverts scoped animations and removes listeners, triggers, and ticker callbacks. Live changes to `prefers-reduced-motion` disable page animation, remove masks/transforms, and destroy Lenis; CSS also disables transitions and page-turn snapshots. Direct hash visits skip the hero entrance, and route positioning remains immediate. Browsers without View Transitions use the heading entrance and normal navigation. No dependency was added. React Router's data router coordinates supported page transitions; pages render synchronously so snapshots contain complete content, and Vite separates application and vendor bundles.

[MOTION-REVIEW.md](MOTION-REVIEW.md) records Anti Slop's preflight purpose checks and delivery evidence for the motion pass. Local screenshots, browser logs, and the animation recording stay in the ignored `.antislop-review/` directory.

[EXPRESSIVE-MOTION-REVIEW.md](EXPRESSIVE-MOTION-REVIEW.md) records the current motion direction and checks. The current browser recording is `.antislop-review/expressive-preview.webm`.

Vercel's SPA rewrite is configured in `vercel.json`. Check [PLACEHOLDERS.md](PLACEHOLDERS.md) before publishing, particularly the deployment domain and social preview image. [REVIEW.md](REVIEW.md) records the verification results and control checks for this revision. Lighthouse and field Web Vitals have not been measured.
