/**
 * Project Case Study Template
 *
 * How to add a new project:
 * 1. Copy this file to `src/content/projects/<slug>.js` (lowercase kebab-case).
 * 2. Set `slug` to match the filename (without `.js`).
 * 3. Put project images in `public/images/projects/<slug>/` (WebP/AVIF preferred).
 * 4. Remove `placeholder: true` (or set `placeholder: false`) and set `published: true`.
 * 5. Run `npm run lint` and `npm run build` and check the dev console for validator warnings.
 *
 * Files starting with `_` (like this template) are ignored automatically by the loader.
 */
export default {
  // Required: must match filename (lowercase kebab-case)
  slug: 'project-slug',

  // Required: plain project title
  title: 'Project Title',

  // Required: brand, company, or organization name
  client: 'Client or Organization Name',

  // Optional: 4-digit year as string or number (leave empty '' until confirmed)
  year: '',

  // Required: your specific role
  role: 'Your Role',

  // Required: non-empty subset of ['marketing', 'branding', 'hr']
  disciplines: ['marketing'],

  // Optional: show on Home Selected Work and sort priority (lower numbers appear first)
  featured: false,
  order: 99,

  // Required: set false to hide everywhere, true to publish
  published: false,

  // Set true for draft placeholders so siteConfig.showPlaceholders can hide them globally
  placeholder: true,

  // Required: 1-2 sentence plain-language overview (shown on Work index and Case Study header)
  summary: 'Plain-language summary of what the project set out to do and what changed.',

  // Optional: short single-line outcome shown on Home and Work cards
  outcomeLine: '',

  // Optional: cover image; leave `src: ''` to show the designed typographic placeholder
  cover: {
    src: '',
    alt: 'Descriptive alt text for the cover visual',
    ratio: '16:9', // '16:9' | '4:3' | '3:2' | '1:1' | '4:5'
    label: 'Project cover',
    dimensions: '2400x1350',
  },

  // Optional: metadata rail fields on the Case Study page
  meta: {
    duration: '',
    tools: [],
    team: '',
  },

  // Optional: verified metrics shown once in the Outcome band; omit or leave [] if none
  metrics: [
    // {
    //   value: '100,000+',
    //   label: 'Short metric label',
    //   note: 'Source and period',
    // },
  ],

  /**
   * Narrative stages render in fixed editorial order:
   * context -> problem -> approach -> execution -> outcome -> retrospective
   * Any empty array or omitted stage is hidden automatically (no empty headings).
   *
   * Supported block types:
   * - { type: 'text', heading?: string, body: string | string[] }
   * - { type: 'image', src: string, alt: string, ratio?: '16:9'|'4:3'|'3:2'|'1:1'|'4:5', layout?: 'contained'|'full', caption?: string, label?: string, dimensions?: string }
   * - { type: 'gallery', columns?: 2 | 3, items: [{ src, alt, ratio?, caption?, label?, dimensions? }] }
   * - { type: 'video', url: string, title?: string, caption?: string, ratio?: '16:9'|'4:3'|'3:2'|'1:1'|'4:5' }
   * - { type: 'deck', url: string, label?: string, note?: string }
   * - { type: 'quote', text: string, attribution?: string }
   */
  story: {
    context: [],
    problem: [],
    approach: [],
    execution: [],
    outcome: [],
    retrospective: [],
  },

  // Optional: external links shown in Case Study sidebar (entries without url are omitted)
  links: [
    // { label: 'Campaign page', url: 'https://example.com' },
  ],
};
